# DEV-04A scenario coverage

**Evidence boundary:** No fresh scenario completed in this rehearsal. `three` was unavailable, so the existing suites failed before executing tests. The “prior” column refers only to DEV-03D's accepted deterministic unit-test receipts at the same pinned runtime source. Neither those receipts nor the current contract validator demonstrate complete gameplay.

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
