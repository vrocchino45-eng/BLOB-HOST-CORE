import unittest

from state_aware_cycle import (
    AcceptanceEvaluator,
    Observation,
    ScenarioPolicy,
)


def observation(*, hud="Surface", candidate="none", held="none"):
    return Observation(
        hud=hud,
        census=f"Silt candidate: {candidate}\nSilt held: {held}",
        telemetry={},
    )


def receipt(unit_id="grain-1", generation=4, charge_sequence=9):
    return {
        "events": [{
            "type": "silt-authoritative-route-decision",
            "decision": {
                "kind": "silt-trajectory",
                "outcome": "released-with-trajectory",
                "unitId": unit_id,
                "launch": {
                    "unitId": unit_id,
                    "generation": generation,
                    "chargeSequence": charge_sequence,
                },
            },
        }],
    }


class ObservationTests(unittest.TestCase):
    def test_reads_silt_state_only_from_observation_surfaces(self):
        state = observation(hud="Silt Pressure: active", candidate="grain-1")
        self.assertTrue(state.in_silt_route)
        self.assertEqual(state.candidate_id, "grain-1")
        self.assertIsNone(state.held_id)

    def test_input_attempt_without_held_id_change_is_not_success(self):
        before = observation(hud="Silt Pressure: active", candidate="grain-1")
        after = observation(hud="Silt Pressure: active", candidate="grain-1")
        result = AcceptanceEvaluator.acquisition("grain-1", before, after, True)
        self.assertTrue(result["inputAttempted"])
        self.assertFalse(result["accepted"])

    def test_acquisition_requires_matching_observed_held_id(self):
        before = observation(hud="Silt Pressure: active", candidate="grain-1")
        after = observation(hud="Silt Pressure: active", held="grain-1")
        result = AcceptanceEvaluator.acquisition("grain-1", before, after, True)
        self.assertTrue(result["accepted"])

    def test_interruption_requires_held_identity_and_no_new_release(self):
        before = observation(hud="Silt Pressure: active", held="grain-1")
        after = observation(hud="Silt Pressure: active", held="grain-1")
        result = AcceptanceEvaluator.interruption("grain-1", before, after, 2, 2, True)
        self.assertTrue(result["accepted"])
        rejected = AcceptanceEvaluator.interruption("grain-1", before, after, 2, 3, True)
        self.assertFalse(rejected["accepted"])

    def test_approach_attempt_requires_a_movement_or_owner_state_change(self):
        before = observation(hud="Silt Pressure: active")
        before.telemetry["lastMovement"] = {
            "position": {"x": 0, "y": 0, "z": 0},
            "movementForces": {"attachmentActive": False},
        }
        after = observation(hud="Silt Pressure: active")
        after.telemetry["lastMovement"] = {
            "position": {"x": 0.02, "y": 0, "z": 0},
            "movementForces": {"attachmentActive": True},
        }
        self.assertTrue(AcceptanceEvaluator.approach(before, after, True)["accepted"])
        self.assertFalse(AcceptanceEvaluator.approach(before, before, True)["accepted"])
        self.assertFalse(AcceptanceEvaluator.approach(before, after, False)["accepted"])

    def test_launch_requires_one_owner_receipt_with_matching_generation(self):
        before = observation(hud="Silt Pressure: active", held="grain-1")
        after = observation(hud="Silt Pressure: active")
        result = AcceptanceEvaluator.launch("grain-1", before, after, {"events": []},
                                            receipt(), True)
        self.assertTrue(result["accepted"])
        self.assertEqual(result["actual"]["generation"], 4)

    def test_duplicate_or_unmatched_launch_receipts_are_not_accepted(self):
        before = observation(hud="Silt Pressure: active", held="grain-1")
        after = observation(hud="Silt Pressure: active")
        duplicate = {"events": receipt()["events"] * 2}
        result = AcceptanceEvaluator.launch("grain-1", before, after, {"events": []},
                                            duplicate, True)
        self.assertFalse(result["accepted"])
        wrong_grain = AcceptanceEvaluator.launch("grain-1", before, after, {"events": []},
                                                 receipt("grain-2"), True)
        self.assertFalse(wrong_grain["accepted"])


class BoundedPolicyTests(unittest.TestCase):
    def test_no_candidate_search_stops_at_configured_bound(self):
        policy = ScenarioPolicy(max_camera_scans=2)
        state = observation(hud="Silt Pressure: active")
        stabilize = policy.decide(state)
        self.assertEqual(stabilize.action, "stabilize")
        policy.complete(stabilize, {"inputAttempted": True, "ownerAcknowledged": True})
        self.assertEqual(policy.decide(state).action, "camera_scan")
        self.assertEqual(policy.decide(state).action, "camera_scan")
        self.assertEqual(policy.decide(state).action, "stop")
        self.assertEqual(policy.stop_reason, "no_eligible_candidate_observed")

    def test_failed_acquisition_stops_after_bounded_retries(self):
        policy = ScenarioPolicy(max_acquire_retries=1)
        state = observation(hud="Silt Pressure: active", candidate="grain-1")
        policy.decide(state)
        stabilize = policy.decide(state)
        policy.complete(stabilize, {"inputAttempted": True, "ownerAcknowledged": True})
        for _ in range(2):
            decision = policy.decide(state)
            self.assertEqual(decision.action, "acquire")
            policy.complete(decision, {"accepted": False})
        self.assertEqual(policy.decide(state).action, "stop")
        self.assertEqual(policy.stop_reason, "candidate_acquisition_not_verified")

    def test_policy_does_not_exceed_three_consecutive_cycles(self):
        policy = ScenarioPolicy(max_cycles=3)
        policy.cycles_completed = 3
        state = observation(hud="Silt Pressure: active")
        self.assertEqual(policy.decide(state).action, "stop")
        with self.assertRaises(ValueError):
            ScenarioPolicy(max_cycles=4)


if __name__ == "__main__":
    unittest.main()
