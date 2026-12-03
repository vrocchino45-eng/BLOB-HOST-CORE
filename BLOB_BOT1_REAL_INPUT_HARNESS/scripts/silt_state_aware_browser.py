#!/usr/bin/env python3
"""DEV-04A state-aware Silt scenario runner using BOT1 and existing REC1."""
from __future__ import annotations

import argparse
import datetime as dt
import hashlib
import json
import pathlib
import subprocess
import time
from collections import deque
from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit

from playwright.sync_api import sync_playwright

from bot1_browser import ReaderPolicy, get_percept, perform, save_json, utc
from bot1d11o_policy import approach as d11o_approach
from state_aware_cycle import (
    AcceptanceEvaluator,
    Observation,
    ScenarioPolicy,
    accepted_launches,
)


ROOT = pathlib.Path(__file__).resolve().parents[2]
CONTRACT_PATH = ROOT / "docs" / "planning" / "dev-03d" / "CURRENT-SILT-FLOW-QUALIFICATION-CONTRACT.json"
EXPECTED_CONTRACT = "CURRENT-SILT-FLOW-DEV03C-v1"
EXPECTED_SOURCE = "e776bcd513e283f6f80bf2c07322e9253b4907b5"


def sha256(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def normalize(data: bytes) -> bytes:
    return data.replace(b"\r\n", b"\n").replace(b"\r", b"\n")


def git(*args: str) -> str:
    completed = subprocess.run(
        ["git", *args], cwd=ROOT, check=True, capture_output=True, text=True,
    )
    return completed.stdout.strip()


def verify_contract() -> dict:
    contract = json.loads(CONTRACT_PATH.read_text(encoding="utf-8"))
    if contract.get("contractId") != EXPECTED_CONTRACT:
        raise RuntimeError(f"Unexpected contract: {contract.get('contractId')}")
    source = contract.get("authorizedSource", {}).get("commit")
    if source != EXPECTED_SOURCE:
        raise RuntimeError(f"Unexpected authorized source: {source}")
    head = git("rev-parse", "HEAD")
    subprocess.run(
        ["git", "merge-base", "--is-ancestor", EXPECTED_SOURCE, "HEAD"],
        cwd=ROOT, check=True, capture_output=True,
    )

    checks = []
    records = contract.get("sourceOwnership", []) + contract.get("runtimeDependencies", [])
    for record in records:
        path = ROOT / pathlib.Path(record["path"])
        raw = path.read_bytes()
        normalized = normalize(raw)
        expected = record.get("normalizedSha256") or record.get("contentSha256")
        actual = sha256(normalized)
        if actual != expected:
            raise RuntimeError(f"Contract hash mismatch for {record['path']}: {actual} != {expected}")
        checks.append({"path": record["path"], "normalizedSha256": actual})

    return {
        "contractId": EXPECTED_CONTRACT,
        "contractBuildId": contract["buildId"],
        "sourceCommit": source,
        "candidateHead": head,
        "sourceIsAncestor": True,
        "normalizedContractFiles": checks,
    }


def with_runtime_flags(url: str, scenario: str) -> str:
    parts = urlsplit(url)
    query = dict(parse_qsl(parts.query, keep_blank_values=True))
    query["flow"] = "1"
    if scenario == "debug":
        query["bot1d11c"] = "1"
    return urlunsplit((parts.scheme, parts.netloc, parts.path, urlencode(query), parts.fragment))


def telemetry_snapshot(page) -> dict:
    return page.evaluate("""() => {
      const api = window.BLOB_TELEMETRY;
      if (!api || typeof api.getSession !== 'function') return {available:false};
      const s = api.getSession();
      const events = s.events || [];
      const movement = s.movementSamples || [];
      const sample = movement.at(-1) || null;
      const forces = sample?.movementForces || {};
      const truth = s.developerTruth?.frameTruth || null;
      const memory = performance.memory ? {
        usedJSHeapSize: performance.memory.usedJSHeapSize,
        totalJSHeapSize: performance.memory.totalJSHeapSize,
        jsHeapSizeLimit: performance.memory.jsHeapSizeLimit
      } : null;
      const frameTiming = truth ? {
        scope: truth.scope,
        total: {
          frames: truth.total?.frames ?? null,
          wallSeconds: truth.total?.wallSeconds ?? null,
          simSeconds: truth.total?.simSeconds ?? null,
          maxGapMs: truth.total?.maxGapMs ?? null,
          gapCounts: truth.total?.gapCounts ?? null,
          callbackRateHz: truth.total?.callbackRateHz ?? null
        },
        windows: (truth.windows || []).slice(-8).map(w => ({
          cellId:w.cellId, frames:w.frames, wallSeconds:w.wallSeconds,
          callbackRateHz:w.callbackRateHz, frameIntervalMs:w.frameIntervalMs,
          gapCounts:w.gapCounts, stageMs:w.stageMs
        })),
        longGapCount: truth.last40LongGaps?.length ?? 0,
        recentLongGaps: (truth.last40LongGaps || []).slice(-10).map(g => ({
          wallAtSeconds:g.wallAtSeconds, cellId:g.cellId, rawMs:g.rawMs,
          simMs:g.simMs, hidden:g.hidden, focused:g.focused
        }))
      } : null;
      return {
        available:true,
        buildId:s.session?.buildId ?? null,
        sessionId:s.session?.id ?? null,
        durationSeconds:s.session?.durationSeconds ?? null,
        eventCount:events.length,
        movementSampleCount:movement.length,
        lastMovement:sample ? {
          cell:sample.cell, position:sample.position, velocity:sample.velocity,
          speed:sample.speed, target:sample.target, attentionTarget:sample.attentionTarget,
          reserve01:sample.reserve01,
          input:sample.input ? {
            move:sample.input.move, pulseHeld:sample.input.pulseHeld,
            pulseCharge01:sample.input.pulseCharge01,
            stabilizeHeld:sample.input.stabilizeHeld, absorbHeld:sample.input.absorbHeld
          } : null,
          movementForces:{
            attachmentActive:forces.attachmentActive ?? null,
            attachmentState:forces.attachmentState ?? null,
            attachmentOwnerSurfaceId:forces.attachmentOwnerSurfaceId ?? null,
            attachmentDetachReason:forces.attachmentDetachReason ?? null
          }
        } : null,
        lastEvent:events.at(-1) ? {
          type:events.at(-1).type,
          time:events.at(-1).wallT ?? events.at(-1).t ?? null
        } : null,
        cellOrRegionEventCount:events.filter(e => /cell|region|mount/i.test(e.type || '')).length,
        frameTiming,
        performanceMemory:memory
      };
    }""")


class ObservationAdapter:
    def __init__(self, page):
        self.page = page

    def observe(self, *, include_telemetry: bool = False) -> Observation:
        panel = self.page.locator('[role="status"]').filter(
            has_text="WORLD OBJECT CENSUS / LS1E1"
        )
        if panel.count():
            self.page.keyboard.press("F8")
            self.page.wait_for_timeout(80)
        self.page.keyboard.press("F8")
        self.page.wait_for_timeout(140)
        census = panel.inner_text(timeout=2000) if panel.count() else ""
        return Observation(
            hud=get_percept(self.page),
            census=census,
            telemetry=telemetry_snapshot(self.page) if include_telemetry else {},
        )


class InputAdapter:
    def __init__(self, page):
        self.page = page
        self.held_keys: set[str] = set()

    def execute(self, decision) -> dict:
        action = decision.action
        attempted = False
        if action == "surface_policy":
            task, objective, reason = decision.surface_task
            perform(self.page, task)
            attempted = task[0] != "observe"
            return {
                "inputAttempted": attempted,
                "inputs": [{"op": task[0], "value": task[1], "durationSeconds": task[2]}],
                "visibleDirective": objective.get("directive"),
                "policyReason": reason,
            }
        if action == "approach_step":
            label, key, seconds = decision.surface_task
            if key is not None and key not in {"w", "a", "s", "c"}:
                raise ValueError(f"Existing D11O approach key not permitted: {key}")
            try:
                if key is not None:
                    self.page.keyboard.down(key)
                self.page.wait_for_timeout(round(seconds * 1000))
            finally:
                if key is not None:
                    self.page.keyboard.up(key)
            attempted = key is not None
            return {
                "inputAttempted": attempted,
                "inputs": [{"op": "bounded_approach", "label": label,
                            "key": key, "durationSeconds": seconds}],
                "policyReason": "reused bounded D11O pre-release approach step",
            }
        if action == "stabilize":
            if "q" not in self.held_keys:
                self.page.keyboard.down("q")
                self.held_keys.add("q")
            self.page.wait_for_timeout(350)
            attempted = True
            inputs = [{"op": "hold", "key": "q", "durationSeconds": 0.35}]
        elif action == "camera_scan":
            key = decision.inputs[0]
            if key not in {"i", "j", "k", "l"}:
                raise ValueError(f"Camera scan key not permitted: {key}")
            self.page.keyboard.press(key)
            self.page.wait_for_timeout(180)
            attempted = True
            inputs = [{"op": "press", "key": key, "durationSeconds": 0.18}]
        elif action == "acquire":
            self.page.keyboard.press("e")
            self.page.wait_for_timeout(300)
            attempted = True
            inputs = [{"op": "press", "key": "e", "durationSeconds": 0.3}]
        elif action == "interrupt_charge":
            self.page.keyboard.down("Space")
            self.page.wait_for_timeout(180)
            self.page.keyboard.up("Space")
            self.page.wait_for_timeout(300)
            attempted = True
            inputs = [{"op": "short_hold", "key": "Space", "durationSeconds": 0.18},
                      {"op": "release", "key": "Space"}]
        elif action == "charge_and_commit":
            self.page.keyboard.down("Space")
            try:
                self.page.wait_for_timeout(1450)
                self.page.keyboard.press("e")
            finally:
                self.page.keyboard.up("Space")
            self.page.wait_for_timeout(450)
            attempted = True
            inputs = [{"op": "hold", "key": "Space", "durationSeconds": 1.45},
                      {"op": "press_while_held", "key": "e"}]
        elif action == "recover_movement":
            if "q" in self.held_keys:
                self.page.keyboard.up("q")
                self.held_keys.remove("q")
            self.page.keyboard.down("w")
            self.page.wait_for_timeout(650)
            self.page.keyboard.up("w")
            attempted = True
            inputs = [{"op": "release", "key": "q"},
                      {"op": "hold", "key": "w", "durationSeconds": 0.65}]
        else:
            raise ValueError(f"Unsupported player action: {action}")
        return {"inputAttempted": attempted, "inputs": inputs}

    def debug_start(self) -> dict:
        self.page.keyboard.press("Shift+6")
        self.page.wait_for_timeout(1600)
        return {
            "inputAttempted": True,
            "inputs": [{"op": "debug_start", "keys": ["Shift", "6"]}],
        }

    def release_all(self) -> None:
        for key in list(self.held_keys):
            self.page.keyboard.up(key)
            self.held_keys.remove(key)


def export_rec1(page, path: pathlib.Path) -> dict:
    with page.expect_download(timeout=20000) as download_info:
        page.keyboard.press("Alt+Shift+E")
    download = download_info.value
    download.save_as(str(path))
    report = json.loads(path.read_text(encoding="utf-8"))
    return {
        "path": str(path),
        "sha256": sha256(path.read_bytes()),
        "eventCount": len(report.get("events", [])),
        "acceptedLaunchCount": len(accepted_launches(report)),
        "captureActive": report.get("captureActive"),
        "droppedDetails": (report.get("summary", {}).get("captureRetention") or {}).get("droppedDetails"),
        "report": report,
    }


def run(args) -> pathlib.Path:
    identity = verify_contract()
    now = dt.datetime.now(dt.timezone.utc).strftime("%Y%m%dT%H%M%SZ")
    run_dir = pathlib.Path(args.output).resolve() / f"DEV04A-SA1_{args.scenario}_s{args.seed}_{now}"
    run_dir.mkdir(parents=True, exist_ok=False)
    url = with_runtime_flags(args.url, args.scenario)
    run_report = {
        "botId": "DEV04A-SA1",
        "startedAt": utc(),
        "seed": args.seed,
        "scenario": args.scenario,
        "classification": "natural_player_route_with_diagnostic_observation"
            if args.scenario == "natural" else "debug_assisted_browser_scenario",
        "sourceAndContract": identity,
        "browserChannel": args.browser_channel,
        "url": url,
        "controlPath": "Playwright keyboard/mouse events through the existing InputSystem",
        "observationPath": "HUD plus existing F8 World Object Census and REC1",
        "policyStateInputs": ["visible HUD objective", "F8 census candidate ID", "F8 census held ID"],
        "directRuntimeStateAccessForDecisions": False,
        "productionInstrumentationChanges": False,
        "actions": [],
        "observations": [],
        "rec1Exports": [],
        "status": "RUNNING",
    }

    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(
            channel=args.browser_channel, headless=args.headless
        )
        context = browser.new_context(
            viewport={"width": 1280, "height": 720},
            accept_downloads=True,
            reduced_motion="reduce",
        )
        page = context.new_page()
        errors: list[str] = []
        page.on("pageerror", lambda error: errors.append(str(error)[:1000]))
        adapter = ObservationAdapter(page)
        input_adapter = InputAdapter(page)
        rec1_index = 0

        try:
            page.goto(url, wait_until="domcontentloaded", timeout=30000)
            page.wait_for_selector("#playtest-hud-panel", timeout=30000)
            page.wait_for_function(
                "() => typeof window.BLOB_TELEMETRY?.getSession === 'function'",
                timeout=30000,
            )
            page.keyboard.press("Shift")
            page.screenshot(path=str(run_dir / "start.png"))
            page.keyboard.press("Alt+Shift+R")
            page.wait_for_timeout(250)
            status = page.locator('[aria-label="BLOB observation recording status"]').inner_text(timeout=3000)
            if "REC " not in status:
                raise RuntimeError(f"REC1 did not indicate recording: {status}")
            run_report["rec1Started"] = True
            initial = adapter.observe(include_telemetry=True)
            run_report["observations"].append({
                "phase": "initial",
                "hud": initial.hud,
                "census": initial.census,
                "telemetry": initial.telemetry,
            })
            run_report["browserBuildId"] = initial.telemetry.get("buildId")
            run_report["browserBuildMatchesContract"] = (
                initial.telemetry.get("buildId") == identity["contractBuildId"]
            )
            run_report["browserBuildDisposition"] = (
                "match" if run_report["browserBuildMatchesContract"]
                else "observed browser build label differs from isolated contract; no source relabeling"
            )

            rec1_index += 1
            baseline = export_rec1(page, run_dir / f"REC1-{rec1_index:02d}-baseline.json")
            run_report["rec1Exports"].append({k: v for k, v in baseline.items() if k != "report"})
            current_report = baseline["report"]
            policy = ScenarioPolicy(max_cycles=3, max_camera_scans=4, max_acquire_retries=2)
            surface_policy = ReaderPolicy(args.seed)
            approach_queue = deque()
            start_time = time.monotonic()
            debug_start_done = args.scenario != "debug"
            step = 0

            while step < args.max_steps and time.monotonic() - start_time < args.max_seconds:
                before = adapter.observe(include_telemetry=bool(approach_queue))
                if args.scenario == "debug" and not debug_start_done:
                    input_result = input_adapter.debug_start()
                    debug_start_done = True
                    page.screenshot(path=str(run_dir / "debug-start.png"))
                    if not page.evaluate("Boolean(window.__BLOB_D11C_PROBE__)"):
                        raise RuntimeError("The opt-in D11C/D11N controlled-start probe did not initialize")
                    start_receipt = page.evaluate(
                        "window.__BLOB_D11C_PROBE__.controlledD11NPreApproachStart()"
                    )
                    if start_receipt.get("kind") != "controlled_preapproach_start_d11n":
                        raise RuntimeError("The existing D11N pre-approach start receipt is missing")
                    run_report.setdefault("debugInterventions", []).append(start_receipt)
                    approach_queue = deque(d11o_approach("tangential"))
                    first_step = approach_queue.popleft()
                    first_decision = type("ApproachDecision", (), {
                        "action": "approach_step",
                        "surface_task": first_step,
                    })()
                    first_input = input_adapter.execute(first_decision)
                    after = adapter.observe(include_telemetry=True)
                    run_report["actions"].append({
                        "scenarioId": "SILT-DEBUG-START",
                        "step": step,
                        "startingState": {"hud": before.hud, "census": before.census},
                        "objective": "establish the focused Silt start using the existing Shift+6 shortcut",
                        "inputs": input_result["inputs"],
                        "attempted": input_result["inputAttempted"],
                        "debugStartReceipt": start_receipt,
                        "firstNormalInput": first_input,
                        "expectedOutcome": "start at the recorded pre-approach pose, then execute one existing normal-input D11O approach step",
                        "actualOutcome": {
                            "inSiltRoute": after.in_silt_route,
                            "heldId": after.held_id,
                            "candidateId": after.candidate_id,
                            "movement": after.telemetry.get("lastMovement"),
                        },
                        "classification": "debug_assisted_start",
                    })
                    step += 1
                    continue

                if not before.in_silt_route and args.scenario == "natural" and (
                    time.monotonic() - start_time >= args.surface_seconds
                ):
                    run_report["status"] = "NATURAL_ROUTE_NOT_REACHED_WITHIN_BOUND"
                    break

                surface_task = None
                if approach_queue and not before.candidate_id and not before.held_id:
                    surface_task = approach_queue.popleft()
                    decision = type("ApproachDecision", (), {
                        "action": "approach_step",
                        "surface_task": surface_task,
                        "objective": "execute the next predeclared D11O normal-input approach step",
                        "expected_transition": "observe the next state; stop approach when a Silt target becomes observable",
                        "inputs": (),
                    })()
                elif not before.in_silt_route:
                    task, objective, reason = surface_policy.decide(before.hud)
                    surface_task = (task, objective, reason)
                    decision = policy.decide(before, surface_task)
                else:
                    if approach_queue and (before.candidate_id or before.held_id):
                        approach_queue.clear()
                    decision = policy.decide(before)
                if decision.action == "stop":
                    run_report["stopReason"] = decision.objective
                    run_report["status"] = "SCENARIO_STOPPED_AT_BOUNDED_POLICY"
                    break

                action_start = {
                    "hud": before.hud,
                    "census": before.census,
                    "telemetry": before.telemetry,
                }
                input_result = input_adapter.execute(decision)
                after = adapter.observe(
                    include_telemetry=decision.action in {"approach_step", "stabilize"}
                )
                result: dict

                if decision.action == "acquire":
                    result = AcceptanceEvaluator.acquisition(
                        decision.target_id, before, after, input_result["inputAttempted"]
                    )
                elif decision.action == "interrupt_charge":
                    rec1_index += 1
                    exported = export_rec1(page, run_dir / f"REC1-{rec1_index:02d}-interruption.json")
                    prior_count = len(accepted_launches(current_report))
                    current_report = exported["report"]
                    run_report["rec1Exports"].append({
                        k: v for k, v in exported.items() if k != "report"
                    })
                    result = AcceptanceEvaluator.interruption(
                        decision.target_id, before, after, prior_count,
                        len(accepted_launches(current_report)), input_result["inputAttempted"],
                    )
                elif decision.action == "charge_and_commit":
                    rec1_index += 1
                    exported = export_rec1(page, run_dir / f"REC1-{rec1_index:02d}-release.json")
                    prior_count = len(accepted_launches(current_report))
                    prior_report = current_report
                    current_report = exported["report"]
                    run_report["rec1Exports"].append({
                        k: v for k, v in exported.items() if k != "report"
                    })
                    result = AcceptanceEvaluator.launch(
                        decision.target_id, before, after,
                        {"events": [e for e in prior_report.get("events", [])
                                    if e.get("type") == "silt-authoritative-route-decision"
                                    and (e.get("decision") or {}).get("kind") == "silt-trajectory"
                                    and (e.get("decision") or {}).get("outcome") == "released-with-trajectory"]},
                        current_report, input_result["inputAttempted"],
                    )
                    result["priorAcceptedLaunchCount"] = prior_count
                    page.screenshot(path=str(run_dir / f"after-launch-{policy.cycles_completed + int(result['accepted'])}.png"))
                elif decision.action == "surface_policy":
                    cell_events_changed = (
                        after.telemetry.get("cellOrRegionEventCount", 0)
                        > before.telemetry.get("cellOrRegionEventCount", 0)
                    )
                    route_changed = before.in_silt_route != after.in_silt_route
                    changed = route_changed or cell_events_changed
                    result = {
                        "inputAttempted": input_result["inputAttempted"],
                        "accepted": bool(input_result["inputAttempted"] and changed),
                        "expected": "Silt-route or active-cell transition",
                        "actual": {"hudTextChanged": before.hud != after.hud,
                                   "siltRouteChanged": route_changed,
                                   "cellOrRegionEventObserved": cell_events_changed},
                        "classification": "route_state_transition_observed" if changed
                            else "attempted_without_relevant_transition",
                    }
                elif decision.action == "stabilize":
                    last = after.telemetry.get("lastMovement") or {}
                    owner_ack = (last.get("input") or {}).get("stabilizeHeld") is True
                    accepted = bool(owner_ack and after.candidate_id)
                    result = {
                        "inputAttempted": input_result["inputAttempted"],
                        "ownerAcknowledged": owner_ack,
                        "accepted": accepted,
                        "expected": decision.expected_transition,
                        "actual": {"stabilizeHeld": owner_ack,
                                   "candidateId": after.candidate_id,
                                   "heldId": after.held_id},
                        "classification": "candidate_observed_under_stabilize" if accepted
                            else "stabilize_owner_state_observed_without_candidate"
                            if owner_ack else "stabilize_input_not_observed_by_owner",
                    }
                elif decision.action == "camera_scan":
                    accepted = bool(after.candidate_id)
                    result = {
                        "inputAttempted": input_result["inputAttempted"],
                        "accepted": accepted,
                        "expected": decision.expected_transition,
                        "actual": {"candidateId": after.candidate_id,
                                   "heldId": after.held_id},
                        "classification": "candidate_observed" if accepted
                            else "camera_scan_attempted_no_candidate_observed",
                    }
                elif decision.action == "approach_step":
                    result = AcceptanceEvaluator.approach(
                        before, after, input_result["inputAttempted"]
                    )
                else:
                    result = {
                        "inputAttempted": input_result["inputAttempted"],
                        "accepted": True,
                        "expected": decision.expected_transition,
                        "actual": "input executed; outcome evaluated from next observation",
                        "classification": "input_attempted_observation_pending",
                    }

                policy.complete(decision, result)
                record = {
                    "scenarioId": f"SILT-{decision.action.upper()}-{step:03d}",
                    "step": step,
                    "startingState": action_start,
                    "objective": decision.objective,
                    "expectedTransition": decision.expected_transition,
                    "inputs": input_result["inputs"],
                    "attempted": input_result["inputAttempted"],
                    "observedTransitions": {
                        "before": {"heldId": before.held_id, "candidateId": before.candidate_id},
                        "after": {"heldId": after.held_id, "candidateId": after.candidate_id},
                        "hudChanged": before.hud != after.hud,
                    },
                    "result": result,
                    "retryCount": policy.acquire_retries,
                    "failureClassification": result.get("classification"),
                    "telemetryReceipt": {
                        "buildId": after.telemetry.get("buildId"),
                        "eventCount": after.telemetry.get("eventCount"),
                        "movementSampleCount": after.telemetry.get("movementSampleCount"),
                    },
                }
                if decision.action == "surface_policy":
                    record["visibleDirective"] = input_result.get("visibleDirective")
                    record["policyReason"] = input_result.get("policyReason")
                if decision.action == "approach_step":
                    record["policyReason"] = input_result.get("policyReason")
                run_report["actions"].append(record)
                if decision.action == "acquire" and result.get("accepted"):
                    page.screenshot(path=str(run_dir / "held-grain.png"))
                if decision.action == "surface_policy" and after.in_silt_route:
                    page.screenshot(path=str(run_dir / "natural-silt-entry.png"))
                step += 1

            final_observation = adapter.observe(include_telemetry=True)
            run_report["observations"].append({
                "phase": "final",
                "hud": final_observation.hud,
                "census": final_observation.census,
                "telemetry": final_observation.telemetry,
            })
            if final_observation.held_id is None and policy.cycles_completed > 0:
                before_move = final_observation.telemetry
                decision = type("RecoveryDecision", (), {
                    "action": "recover_movement", "inputs": (), "objective": "verify ordinary movement recovery"
                })()
                move_result = input_adapter.execute(decision)
                after_move = adapter.observe(include_telemetry=True)
                before_position = (before_move.get("lastMovement") or {}).get("position")
                after_position = (after_move.telemetry.get("lastMovement") or {}).get("position")
                moved = bool(before_position and after_position and any(
                    abs(float(after_position.get(axis, 0)) - float(before_position.get(axis, 0))) > 0.001
                    for axis in ("x", "y", "z")
                ))
                run_report["actions"].append({
                    "scenarioId": "SILT-ORDINARY-MOVEMENT-RECOVERY",
                    "objective": "return to ordinary movement after accepted Silt interaction",
                    "inputs": move_result["inputs"],
                    "attempted": move_result["inputAttempted"],
                    "expectedOutcome": "movement telemetry shows a post-interaction sample",
                    "actualOutcome": {
                        "movementSampleCountBefore": before_move.get("movementSampleCount"),
                        "movementSampleCountAfter": after_move.telemetry.get("movementSampleCount"),
                        "positionBefore": before_position,
                        "positionAfter": after_position,
                        "positionChanged": moved,
                    },
                    "classification": "movement_observed" if moved else "movement_not_verified",
                })
            input_adapter.release_all()
            page.keyboard.press("Alt+Shift+R")
            page.wait_for_timeout(300)
            rec1_index += 1
            final_rec = export_rec1(page, run_dir / f"REC1-{rec1_index:02d}-final.json")
            run_report["rec1Exports"].append({
                k: v for k, v in final_rec.items() if k != "report"
            })
            run_report["rec1Summary"] = final_rec["report"].get("summary")
            run_report["finalCensus"] = final_rec["report"].get("finalCensus")
            run_report["finalAuthority"] = final_rec["report"].get("finalAuthority")
            run_report["telemetryResourceObservations"] = final_observation.telemetry
            run_report["pageErrors"] = errors
            run_report["completedAt"] = utc()
            run_report.setdefault("status", "COMPLETED")
            if step >= args.max_steps:
                run_report["status"] = "STEP_BOUND_REACHED"
            elif time.monotonic() - start_time >= args.max_seconds:
                run_report["status"] = "TIME_BOUND_REACHED"
            run_report["verifiedCycles"] = policy.cycles_completed
            run_report["policyStopReason"] = policy.stop_reason
            run_report["remainingScenarioLimitations"] = [
                "Stale aim and mount/context interruption were not deliberately induced in the live browser.",
                "Duplicate release and stale held-generation rejection are covered only by the controlled fixture if it passes.",
                "Controller-path input was not simulated; keyboard/mouse results are not controller qualification.",
                "No human playtest or feel assessment was performed.",
            ]
            save_json(run_dir / "RUN.json", run_report)
            page.screenshot(path=str(run_dir / "end.png"))
        except Exception as error:
            run_report["status"] = "FAILED"
            run_report["failure"] = f"{type(error).__name__}: {error}"
            run_report["pageErrors"] = errors
            run_report["completedAt"] = utc()
            save_json(run_dir / "RUN.json", run_report)
            raise
        finally:
            input_adapter.release_all()
            context.close()
            browser.close()

    return run_dir


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--scenario", choices=("natural", "debug"), required=True)
    parser.add_argument("--url", default="http://127.0.0.1:5173/")
    parser.add_argument("--output", default=str(ROOT / "docs" / "planning" / "dev-04a" / "evidence"))
    parser.add_argument("--seed", type=int, default=4104)
    parser.add_argument("--max-steps", type=int, default=100)
    parser.add_argument("--max-seconds", type=float, default=110)
    parser.add_argument("--surface-seconds", type=float, default=45)
    parser.add_argument("--browser-channel", default="msedge")
    parser.add_argument("--headless", action="store_true")
    args = parser.parse_args()
    if args.max_steps < 1 or args.max_seconds <= 0 or args.surface_seconds <= 0:
        parser.error("step and time bounds must be positive")
    print(run(args))


if __name__ == "__main__":
    main()
