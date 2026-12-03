"""Reusable objective/observation/evaluation primitives for browser bots."""
from __future__ import annotations

from dataclasses import dataclass
import re
from typing import Any


_CANDIDATE = re.compile(r"^Silt candidate:\s*(\S+)", re.MULTILINE)
_HELD = re.compile(r"^Silt held:\s*(\S+)", re.MULTILINE)


@dataclass(frozen=True)
class Observation:
    hud: str
    census: str
    telemetry: dict[str, Any]

    @property
    def in_silt_route(self) -> bool:
        return "silt pressure:" in self.hud.lower()

    @property
    def candidate_id(self) -> str | None:
        match = _CANDIDATE.search(self.census)
        value = match.group(1) if match else None
        return value if value and value.lower() != "none" else None

    @property
    def held_id(self) -> str | None:
        match = _HELD.search(self.census)
        value = match.group(1) if match else None
        return value if value and value.lower() != "none" else None


@dataclass(frozen=True)
class Decision:
    action: str
    objective: str
    expected_transition: str
    inputs: tuple[str, ...] = ()
    target_id: str | None = None
    surface_task: tuple[Any, ...] | None = None


def accepted_launches(report: dict[str, Any]) -> list[dict[str, Any]]:
    accepted = []
    for event in report.get("events", []):
        if event.get("type") != "silt-authoritative-route-decision":
            continue
        decision = event.get("decision") or {}
        launch = decision.get("launch") or {}
        if (decision.get("kind") == "silt-trajectory"
                and decision.get("outcome") == "released-with-trajectory"
                and launch.get("chargeSequence") is not None):
            accepted.append(decision)
    return accepted


class ScenarioPolicy:
    """Replan from visible objectives and the existing read-only Silt census."""

    def __init__(self, *, max_cycles: int = 3, max_camera_scans: int = 4,
                 max_acquire_retries: int = 2):
        if not 1 <= max_cycles <= 3:
            raise ValueError("max_cycles must be 1..3")
        if not 0 <= max_camera_scans <= 8:
            raise ValueError("max_camera_scans must be 0..8")
        if not 0 <= max_acquire_retries <= 2:
            raise ValueError("max_acquire_retries must be 0..2")
        self.max_cycles = max_cycles
        self.max_camera_scans = max_camera_scans
        self.max_acquire_retries = max_acquire_retries
        self.cycles_completed = 0
        self.camera_scans = 0
        self.acquire_retries = 0
        self.stabilize_attempts = 0
        self.stabilize_held = False
        self.interruption_checked = False
        self.stop_reason: str | None = None

    def decide(self, observation: Observation,
               surface_task: tuple[Any, ...] | None = None) -> Decision:
        if self.stop_reason:
            return Decision("stop", self.stop_reason, "no further input")
        if not observation.in_silt_route:
            return Decision("surface_policy", "follow the visible player-route objective",
                            "observe a route-state transition", surface_task=surface_task)
        if self.cycles_completed >= self.max_cycles:
            self.stop_reason = "cycle_limit_reached"
            return Decision("stop", self.stop_reason, "no further input")

        held_id = observation.held_id
        if held_id:
            if not self.interruption_checked:
                return Decision("interrupt_charge", "verify short charge interruption preserves the held grain",
                                "same held ID and no new trajectory receipt",
                                inputs=("Space down briefly", "Space up"), target_id=held_id)
            return Decision("charge_and_commit", "charge the observed held grain and commit once",
                            "one authoritative directed trajectory receipt and held ID cleared",
                            inputs=("Space hold", "E press while held"), target_id=held_id)

        candidate_id = observation.candidate_id
        if candidate_id:
            if not self.stabilize_held:
                return Decision("stabilize", "hold Stabilize to retain the observed candidate",
                                "candidate remains observable while Stabilize is held",
                                inputs=("Q hold",), target_id=candidate_id)
            return Decision("acquire", "acquire the observed eligible Silt candidate",
                            "held ID equals the pre-input candidate ID",
                            inputs=("E press while Q is held",), target_id=candidate_id)

        if not self.stabilize_held:
            if self.stabilize_attempts >= 2:
                self.stop_reason = "stabilize_input_not_observed"
                return Decision("stop", self.stop_reason, "no further input")
            return Decision("stabilize", "search for an eligible Silt candidate using normal input",
                            "an eligible candidate becomes observable",
                            inputs=("Q hold",))
        if self.camera_scans < self.max_camera_scans:
            key = ("l", "j", "i", "k")[self.camera_scans]
            self.camera_scans += 1
            return Decision("camera_scan", "bounded camera scan for an eligible Silt candidate",
                            "candidate ID appears in the read-only census",
                            inputs=(key,))
        self.stop_reason = "no_eligible_candidate_observed"
        return Decision("stop", self.stop_reason, "no further input")

    def complete(self, decision: Decision, result: dict[str, Any]) -> None:
        if decision.action == "stabilize":
            self.stabilize_attempts += 1
            self.stabilize_held = result.get("ownerAcknowledged") is True
            if not self.stabilize_held and self.stabilize_attempts >= 2:
                self.stop_reason = "stabilize_input_not_observed"
        elif decision.action == "acquire":
            if result.get("accepted") is True:
                self.acquire_retries = 0
                self.interruption_checked = False
            else:
                self.acquire_retries += 1
                if self.acquire_retries > self.max_acquire_retries:
                    self.stop_reason = "candidate_acquisition_not_verified"
        elif decision.action == "interrupt_charge":
            self.interruption_checked = result.get("accepted") is True
            if not self.interruption_checked:
                self.stop_reason = "interrupted_charge_outcome_not_verified"
        elif decision.action == "charge_and_commit":
            if result.get("accepted") is True:
                self.cycles_completed += 1
                self.camera_scans = 0
                self.acquire_retries = 0
                self.interruption_checked = False
            else:
                self.stop_reason = "directed_launch_not_authoritatively_verified"


class AcceptanceEvaluator:
    """Evaluate observed state changes, never infer success from input alone."""

    @staticmethod
    def acquisition(candidate_id: str | None, before: Observation,
                    after: Observation, input_attempted: bool) -> dict[str, Any]:
        accepted = bool(input_attempted and candidate_id
                        and before.held_id is None and after.held_id == candidate_id)
        return {
            "inputAttempted": input_attempted,
            "accepted": accepted,
            "expected": candidate_id,
            "actual": after.held_id,
            "classification": "state_transition_verified" if accepted else "attempted_not_accepted",
        }

    @staticmethod
    def interruption(held_id: str | None, before: Observation, after: Observation,
                     prior_decisions: int, current_decisions: int,
                     input_attempted: bool) -> dict[str, Any]:
        accepted = bool(input_attempted and held_id and after.held_id == held_id
                        and current_decisions == prior_decisions)
        return {
            "inputAttempted": input_attempted,
            "accepted": accepted,
            "expected": {"heldId": held_id, "newTrajectoryReceipts": 0},
            "actual": {"heldId": after.held_id,
                       "newTrajectoryReceipts": current_decisions - prior_decisions},
            "classification": "interruption_recovered" if accepted else "interruption_unverified",
        }

    @staticmethod
    def approach(before: Observation, after: Observation,
                 input_attempted: bool) -> dict[str, Any]:
        before_move = before.telemetry.get("lastMovement") or {}
        after_move = after.telemetry.get("lastMovement") or {}
        before_position = before_move.get("position") or {}
        after_position = after_move.get("position") or {}
        moved = bool(before_position and after_position and any(
            abs(float(after_position.get(axis, 0)) - float(before_position.get(axis, 0))) > 0.001
            for axis in ("x", "y", "z")
        ))
        before_attachment = (before_move.get("movementForces") or {}).get("attachmentActive")
        after_attachment = (after_move.get("movementForces") or {}).get("attachmentActive")
        attachment_changed = before_attachment != after_attachment
        identity_changed = (before.candidate_id != after.candidate_id
                            or before.held_id != after.held_id)
        changed = moved or attachment_changed or identity_changed
        accepted = bool(input_attempted and changed)
        return {
            "inputAttempted": input_attempted,
            "accepted": accepted,
            "stateChanged": changed,
            "expected": "an observed movement, attachment, candidate, or held-identity transition",
            "actual": {
                "positionBefore": before_position,
                "positionAfter": after_position,
                "positionChanged": moved,
                "attachmentBefore": before_attachment,
                "attachmentAfter": after_attachment,
                "attachmentChanged": attachment_changed,
                "candidateBefore": before.candidate_id,
                "candidateAfter": after.candidate_id,
                "heldBefore": before.held_id,
                "heldAfter": after.held_id,
            },
            "classification": "state_transition_observed" if accepted else
                "transition_during_observation_only" if changed and not input_attempted else
                "attempted_without_verified_state_transition" if input_attempted else
                "no_input_no_transition",
        }

    @staticmethod
    def launch(expected_id: str | None, before: Observation, after: Observation,
               prior_report: dict[str, Any], current_report: dict[str, Any],
               input_attempted: bool) -> dict[str, Any]:
        prior = accepted_launches(prior_report)
        current = accepted_launches(current_report)
        new = current[len(prior):] if len(current) >= len(prior) else []
        receipt = new[0] if len(new) == 1 else None
        launch = (receipt or {}).get("launch") or {}
        held = launch.get("unitId")
        generation = launch.get("generation")
        verified = bool(input_attempted and len(new) == 1
                        and receipt.get("unitId") == expected_id
                        and held == expected_id and isinstance(generation, int)
                        and after.held_id is None)
        return {
            "inputAttempted": input_attempted,
            "accepted": verified,
            "expected": {"unitId": expected_id, "newAcceptedLaunches": 1,
                         "heldIdAfter": None},
            "actual": {"newAcceptedLaunches": len(new), "unitId": held,
                       "generation": generation, "heldIdAfter": after.held_id},
            "receipt": receipt,
            "classification": "authoritative_launch_verified" if verified
                else "attempted_not_authoritatively_verified",
        }
