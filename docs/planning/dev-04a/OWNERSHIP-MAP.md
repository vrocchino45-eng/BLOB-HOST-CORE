# DEV-04A Silt-flow ownership and event flow

This is a source-based game-system ownership map, not a claim that a complete Silt-flow transition was observed. Roles follow the pinned current contract and runtime registration. The continuation adds test-only bot policy/observation code; no runtime implementation was modified.

## Event path

1. **`InputSystem`** reads physical keyboard/gamepad input and emits the Silt launch-charge record after pulse, grip, stabilization, context, and charge checks. **`ControlMap`** maps physical controls to stable gameplay actions; region systems should consume actions rather than remap physical controls.
2. **`TargetingSystem`** produces current target and Silt launch-aim state. The route must use fresh aim rather than stale legacy attention.
3. **`SiltPressureRouteSystem`** is authoritative for the held material and directed-launch decision. It validates held identity/generation, current charge, aim, and route state; accepts or rejects release and updates the route's material ownership.
4. **`SiltTrajectoryMemory`** records/cancels held trajectory and records release trajectory for the material. It is the trajectory-memory owner, not a second launch-decision owner.
5. **`CoreRadialPerformanceSystem`** consumes input/radial flow and launch state, including reserve behavior.
6. **`CoreFlowSystem`** owns flow simulation and contact validity. It is opt-in via `?flow=1` in `src/main.js`.
7. **`RegionalTerritoryExpansion`** is the flow-region/contact-provider boundary and applies accepted flow to territorial state.
8. **`GameRuntime` / `SystemRegistry`** constructs and registers owners. The observed registration sequence places input before targeting and Silt route, then radial performance; CoreFlow/reserve settlement are conditionally registered, and session telemetry is later in the runtime sequence.
9. **`SessionTelemetrySystem`** records session state and supports marker/export shortcuts; it observes rather than authorizes a launch.

## Ownership boundaries to preserve and inspect

| Concern | Primary owner | Boundary / audit question |
|---|---|---|
| Physical device read and action mapping | `InputSystem`, `ControlMap` | Does the charge correspond to a fresh physical press/release and retain device ownership? |
| Candidate selection and launch aim | `TargetingSystem` | Is the aim fresh and explicit, with no stale candidate carried across invalidation? |
| Held identity, generation, route state, launch accept/reject | `SiltPressureRouteSystem` | Does one route transaction own held-to-released state and enforce generation/mount checks? |
| Held/released trajectory samples | `SiltTrajectoryMemory` | Are holds cancelled on interruption/remount and released exactly once? |
| Radial charge/reserve and launch debit | `CoreRadialPerformanceSystem` | Is one accepted release paired with one debit/sequence and no second reserve owner? |
| Flow phase and contact validity | `CoreFlowSystem` | Does visual contact reflect the same obstruction/reach decision as flow acceptance? |
| Region receipt and territory consequence | `RegionalTerritoryExpansion` | Is territory updated only for accepted, valid contact and not duplicated by another consumer? |
| Construction, update order, opt-in mode | `GameRuntime` | Does registration/order produce a single consistent transition across route, flow, and telemetry? |
| Observation/export | `SessionTelemetrySystem` | Do recorded events distinguish attempt, rejection reason, acceptance, resource change, and recovery? |

## Unverified risks (not findings of observed runtime defects)

- No successful directed-flow transition occurred, so the live update ordering and ownership handoffs for target, charge, release, resource settlement, and trajectory/contact remain unverified.
- A route can retain a held material while ordinary targeting changes focus; existing subsystem tests cover retargeting/flow ownership, but no live interaction was recorded.
- Interruption, remount, context changes, stale aim, and held-generation changes need live confirmation that charge, trajectory, reserve, and ordinary movement return coherently.
- Launch trajectory, contact geometry, territory receipt, and visual cues must be checked together; subsystem success alone does not establish presentation/runtime agreement.
- Telemetry is an observer. Do not treat a telemetry snapshot or synthetic call as proof that a player-facing transition occurred.

## Continuation runtime observation boundary

The earlier BOT1 Edge sessions exercised real browser input at the surface; the D11O sessions captured focused attachment/contact frames. The Continuation 2 state-aware browser runner then made a bounded natural-route attempt and a debug-assisted shelf approach. The natural attempt did not reach Silt; the debug run observed attachment to `SILT_ENTRY_SEDIMENT_SHELF_D11B` but no eligible candidate or held grain. Both REC1 reports contained zero Silt route decisions and zero trajectory outcomes. Thus, none of these sessions verifies a live ownership handoff among `InputSystem`, `TargetingSystem`, `SiltPressureRouteSystem`, `CoreRadialPerformanceSystem`, `CoreFlowSystem`, territory expansion, and `GameRuntime`; no conflict or resolution is inferred.

## Test-bot responsibility map

| Test responsibility | Owner | Evidence boundary |
|---|---|---|
| Visible surface objective selection | Existing BOT1 `ReaderPolicy` | Decides from the visible HUD; does not establish route completion by itself. |
| Focused approach inputs | Existing D11O approach policy, called by the DEV-04A runner | Reuses the bounded predeclared sequence; debug-assisted start is recorded separately from natural progression. |
| Scenario observation | New `ObservationAdapter` | Reads HUD and the existing F8 World Object Census for candidate/held IDs. Runtime telemetry is recorded for receipts/resource observations, not used to mutate game state. |
| Player input | New `InputAdapter` | Sends Playwright keyboard events through existing browser input handling. No production input changes and no controller qualification. |
| Objective/retry bounds | New `ScenarioPolicy` | Stops after at most three cycles, four camera scans, and two acquisition retries; the final runs verified zero cycles. |
| Acceptance decision | New `AcceptanceEvaluator` | Requires matching observed candidate/held identity, unchanged held state for interruption, or exactly one authoritative REC1 launch receipt with matching ID/generation. Input attempts alone are not successes. |
| Evidence and telemetry | Existing REC1 plus new runner | Records scenario, seed, input, before/after state, decision result, retry count, export, and screenshots. The runner reports the browser build label mismatch rather than relabeling it. |

This separation qualifies the test harness's observation and evidence behavior only. It does not qualify gameplay, change owner authority, or prove that the mapped runtime systems produced a complete player-facing transition.
