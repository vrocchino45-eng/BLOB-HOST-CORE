# DEV-04A scenario coverage

**Evidence boundary:** The table below preserves the initial blocker report's status at commit `47a9500ef034a2985882293215cab18c9c07e701`. At that point, no fresh scenario completed because `three` was unavailable. The “prior” column refers only to DEV-03D's accepted deterministic unit-test receipts at the same pinned runtime source. Neither those receipts nor the current contract validator demonstrates complete gameplay. Later Windows and Continuation 2 evidence is appended separately.

| # | Scenario | Prior deterministic evidence | Fresh DEV-04A evidence | Result |
|---|---|---|---|---|
| 1 | Normal Silt entry and exit | No complete runtime route receipt identified | None; no full `GameRuntime` session | Not executed |
| 2 | Valid target acquisition | Directed-launch suite, 11/11 reported in DEV-03D | Suite blocked at import (`three`) | Prior unit evidence only |
| 3 | Held-object identity and generation tracking | Directed-launch suite, 11/11 | Suite blocked at import | Prior unit evidence only |
| 4 | Charge initiation, accumulation, and release | Directed-launch and input suites reported passing | Both suites blocked at import | Prior unit evidence only |
| 5 | Directed launch toward an eligible target | Directed-launch suite, 11/11 | Suite blocked at import | Prior unit evidence only |
| 6 | Invalid or stale aim rejection | Directed-launch suite, 11/11 | Suite blocked at import | Prior unit evidence only |
| 7 | Interrupted charge | Directed-launch suite, 11/11 | Suite blocked at import | Prior unit evidence only |
| 8 | Mount and remount behavior | Directed-launch suite, 11/11 | Suite blocked at import | Prior unit evidence only |
| 9 | Duplicate launch prevention | Directed-launch suite, 11/11 | Suite blocked at import | Prior unit evidence only |
| 10 | Reserve consumption and recovery | Directed-launch suite, 11/11 | Suite blocked at import | Prior unit evidence only |
| 11 | Trajectory and contact consistency | Directed-launch and flow suites reported passing; obstruction/contact cases are subsystem tests | Both suites and installed-route harness blocked at import | Prior subsystem evidence only |
| 12 | Ordinary non-Silt input behavior | Input suite and directed suite's ordinary Pulse cases reported passing | Both suites blocked at import | Prior unit evidence only |
| 13 | Repeated Silt interaction cycles | No end-to-end multi-cycle runtime receipt identified | No runtime session | Not established |
| 14 | Return to ordinary movement and interaction | No end-to-end post-Silt movement/interaction receipt identified | No runtime session | Not established |

## Harness scope

- `scripts/testPI02DirectedSiltLaunch.mjs` models route, input, targeting, flow, and charge interactions with deterministic fixtures. It covers valid/invalid launch, identity/generation, interruption/remount, exactly-once launch, reserve, and related subsystem behavior; it is not a live player loop.
- `scripts/testF1SiltFlow.mjs` models input, flow, receiver/contact, obstruction, and territory interactions; it is not a live player loop.
- `SILT_INSTALLED_INTEGRATION1.mjs` exercises an installed route with authored recipes and controlled pose/progress; it is not full `GameRuntime` gameplay or real device input.
- No current recorded-seed replay or current directed-launch browser harness was identified.

## Acceptance status

Fresh evidence does **not** establish exact-once launch, invalid/stale rejection, resource consistency, interrupted recovery, ordinary input availability, or repeated-cycle stability in the running game. Prior unit receipts support those areas only within their deterministic fixtures. Those acceptance checks remain open pending fresh execution in an approved, dependency-complete environment; full gameplay integration evidence remains outstanding.

## Continuation evidence — 2026-12-03

The following are fresh runtime observations, not acceptance of the Silt-flow player loop:

| # | Scenario | Fresh continuation evidence | Result |
|---|---|---|---|
| 1 | Normal Silt entry and exit | BOT1 began at the surface nursery in three real-browser sessions; none entered or exited Silt | Not established |
| 2 | Valid target acquisition | No target acquisition receipt; the BOT1 policy used HUD text only | Not executed |
| 3 | Held-object identity and generation tracking | No Silt route decision or held-grain receipt in live BOT1/D11O sessions | Not executed |
| 4 | Charge initiation, accumulation, and release | No directed Silt charge sequence was run | Not executed |
| 5 | Directed launch toward an eligible target | No live directed Silt launch was run | Not executed |
| 6 | Invalid or stale aim rejection | No live stale/invalid Silt aim was presented | Not executed |
| 7 | Interrupted charge | No live Silt charge to interrupt | Not executed |
| 8 | Mount and remount behavior | No Silt route mount/remount receipt | Not executed |
| 9 | Duplicate launch prevention | No live Silt launch edge was exercised | Not executed |
| 10 | Reserve consumption and recovery | No live Silt reserve transaction was exercised | Not executed |
| 11 | Trajectory and contact consistency | D11O recorded a separate attachment/contact experiment: 12 sampled support gates and fixed-direction inputs, with 9 `deliberate_away_input` detach reasons and 3 `none`; it recorded zero Silt route decisions or trajectory outcomes | Focused attachment evidence only; Silt trajectory/contact consistency not established |
| 12 | Ordinary non-Silt input behavior | Three real Edge BOT1 profiles exercised browser keyboard/mouse input at the surface; 895 REC1 events, no event drops/errors | Surface input exercised; no full regression claim |
| 13 | Repeated Silt interaction cycles | No repeated Silt-flow interaction cycle | Not executed |
| 14 | Return to ordinary movement and interaction | No post-Silt return transition | Not executed |

BOT1 used seed 11 for each of its three profiles and requested 25 seconds per run. D11O completed 16/16 recorder captures over two rounds. These browser receipts demonstrate a running application and real browser input, but do not substitute for the missing directed-flow scenarios or human assessment. See `BOT-RECEIPTS.json` and `evidence/windows-bot/` for exact receipt indexes and hashes.

## Continuation 2 — state-aware directed bot qualification

The new bounded bot used HUD objectives, the existing F8 census for candidate/held IDs, normal Playwright keyboard input, and REC1 route-decision events. A separate input attempt is not counted as success without an observed state transition or matching authoritative receipt. Five exploratory iterations are retained; the final natural and debug-assisted receipts are indexed with raw-byte hashes in `evidence/DEV04A-SA1-RUN-MANIFEST.json`.

| # | Scenario | Continuation 2 evidence | Result |
|---|---|---|---|
| 1 | Normal Silt entry and exit | Natural seed 4104 did not reach Silt within 27 bounded actions. Debug seed 4107 reached an attached entry shelf but did not complete entry/exit. | Not established |
| 2 | Valid target acquisition | Debug F8 census showed no eligible candidate; no acquisition input could be meaningfully evaluated. | Not executed |
| 3 | Held-object identity and generation tracking | No live held-grain ID or generation was observed. | Not established |
| 4 | Charge initiation, accumulation, and release | No live held grain; no charge sequence. | Not executed |
| 5 | Directed launch toward an eligible target | Zero authoritative Silt trajectory receipts in both final browser runs. | Not executed |
| 6 | Invalid or stale aim rejection | No live aim/release attempt; generation-mismatch rejection is covered only by the controlled fixture. | Not established live |
| 7 | Interrupted charge | No live charge to interrupt; fixture and policy tests are bounded deterministic tests only. | Not established live |
| 8 | Mount and remount behavior | No Silt interaction mount/remount cycle was attempted. | Not executed |
| 9 | Duplicate launch prevention | No live release edge; duplicate-release assertion passes only in the controlled fixture. | Not established live |
| 10 | Reserve consumption and recovery | No live Silt launch/reserve transaction. | Not executed |
| 11 | Trajectory and contact consistency | Debug run attached at `SILT_ENTRY_SEDIMENT_SHELF_D11B`; REC1 reported zero Silt route decisions and trajectories. | Attachment observation only |
| 12 | Ordinary non-Silt input behavior | Natural route runner executed 27 surface-policy actions with real browser keyboard events. This is not a full input-regression qualification. | Input attempted; regression incomplete |
| 13 | Repeated Silt interaction cycles | No valid live cycle; zero verified cycles (required minimum three remains unmet). | Not executed |
| 14 | Return to ordinary movement and interaction | No post-Silt transition was reached. | Not established |

Both final runs reported zero page errors and zero dropped REC1 event details, but the live browser build label was `HC-031W1`, not contract build `HC-SILT-DEV03C`. Therefore they are genuine running-browser observations, not current-contract Silt-flow qualification. No controller-path or human testing was performed.

The release fixture retains the original eight assertions and adds one negative mismatched-generation case; **9/9 pass**. The state-aware policy/evaluator suite passes **10/10**. These deterministic test results are reported separately from browser outcomes and do not close any live scenario above.
