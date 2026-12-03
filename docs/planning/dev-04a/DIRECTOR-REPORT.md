# DEV-04A — Silt-flow Integration Rehearsal

**Disposition requested:** Director review only  
**Rehearsal date:** 2026-12-03  
**Human playtest:** Not authorized; do not launch or request participants before Director review.

## Current disposition — Continuation 2

The state-aware test harness is implemented and its focused tests pass. The release fixture now uses the production constructor and constructor-owned collaborators; all eight original assertions remain, and a generation-mismatch negative case was added (9/9 pass). Fresh natural-route and debug-assisted Edge runs stopped without observing an eligible Silt candidate or held grain. Both used a browser page labeled `HC-031W1`, not the authorized `HC-SILT-DEV03C` contract build, so neither qualifies the directed player loop. No directed launch, repeated cycle, or post-launch recovery was established. Stop for Director review; human testing, DEV-04B, gameplay work, and production integration remain unauthorized.

The original blocker report at commit `47a9500ef034a2985882293215cab18c9c07e701` is retained below as a dated snapshot. Continuation 2 adds evidence without replacing that report or relaxing any historical gate.

## Decision summary

As published at `47a9500ef034a2985882293215cab18c9c07e701`, the isolated source and contract identity were verified, but the pinned worktree had no installed dependencies and the authorized full gameplay rehearsal could not start. That initial blocker report is a historical snapshot; subsequent Windows execution and browser evidence are recorded in the continuation sections below.

This remains a rehearsal report, not gameplay acceptance. Deterministic subsystem tests and controlled browser observations do not substitute for the missing directed Silt-flow player loop.

## Initial blocker snapshot — published at `47a9500`

- Runtime source: `e776bcd513e283f6f80bf2c07322e9253b4907b5`.
- Qualification tooling: `7861b09efbc3a80155317c6a7b0f63b7fa5969a5`, a later documentation/tooling commit descended from the pinned runtime source.
- Current contract: `CURRENT-SILT-FLOW-DEV03C-v1`, build identity `HC-SILT-DEV03C`.
- Candidate branch: `docs/dev-04a-candidate`, based on the accepted qualification snapshot.
- Rehearsal worktree: `/tmp/blob-host-core-dev04a-source`; accepted sparse roots retained.
- Original checkout was not switched or modified. Its local stash list was empty at inspection; no stash was created, applied, or dropped. The two stashes referenced by the task could not be verified in this clone.
- No gameplay, CI, contract, lockfile, historical validator, or original source changes were made. See `CHANGED-FILES.json`.

## Qualification and build

- Current contract validator: **PASS**, 17 files, exact contract/build/source tuple. This is static identity and provenance validation, not behavioral qualification.
- Current contract selection/provenance tests: **PASS**, 9/9.
- Callback-audit fixtures: **PASS**, 18/18; source scan: **PASS**.
- DEV-01 preflight: **PASS**, 10/10, using Python 3.12.3 in this environment.
- Lockfile SHA-256: `8008e989cf4e562d66bff81ce9e8465ae4e5f824ecaa910fc8dc9eac4b6eba65`, matching the accepted record.
- Environment: Node `v22.23.5` and npm `10.9.9` match accepted versions. Python `3.12.3` is not the previously qualified patch version `3.12.10`.
- `npm ci --no-audit --no-fund` could not resolve the lockfile's private Artifactory host (`ENOTFOUND`). The lockfile was not rewritten and no dependency bypass was attempted.
- Fresh `npm run build`: **BLOCKED**, local Vite executable absent after the failed install. Accepted DEV-03D full/sparse build manifests remain identical (541 files, 5,536,183 bytes; file-list SHA-256 `311a1da4720d91e9003a8fcffc394a1046c5a06948a42fe7c4895ded0059d0c8`). This is prior build-equivalence evidence, not a fresh DEV-04A build.

## Bot rehearsal and regressions

Both existing primary suites are deterministic subsystem simulations, not complete player gameplay. Prior DEV-03D records report directed-launch **11/11** and Silt-flow/input **22/22** at the pinned runtime source. They are useful prior regression evidence only; they were not freshly executed here.

Fresh attempts of `scripts/testPI02DirectedSiltLaunch.mjs`, `scripts/testF1SiltFlow.mjs`, and `SILT_INSTALLED_INTEGRATION1.mjs` each stopped during module loading because `three` was missing. The first two suites, the installed-route harness, and the Vite build therefore provide no fresh scenario outcomes. No current headless directed-launch/gameplay harness or recorded-seed replay was found. Coverage and evidence boundaries are in `SCENARIO-COVERAGE.md` and `BOT-RECEIPTS.json`.

## Historical blockers

- C62 remains unqualified and fails as expected: 8/9 provenance checks; `historical_unchanged:src/input/InputSystem.js` differs from the historic hash.
- HC-031W1's prior DEV-03D report records `GatheringGroundAliveSystem.updateReactiveEncounters` hash drift. In the present checkout, the HC-031W1 validator instead stops on `TargetingSystem.scoreCandidate`; direct comparison finds the GatheringGround method and the other seven locked methods match their recorded hashes. This is an unresolved evidence discrepancy, **not** a repair or clearance of either historical finding.
- The optional controller-pulse validator could not run because `three` is unavailable. Its imported `src/morph/SignalChorusArrivalSystem.js` dependency is absent, as already recorded in DEV-03D. It was not bypassed or repaired.
- Historical HC-031W1 and C62 records and validators were left unchanged.

## System ownership and resource evidence

The ownership/event-flow map and instrumentation limitations are documented in `OWNERSHIP-MAP.md` and `RESOURCE-OBSERVATIONS.md`. No controlled runtime timing, CPU, memory, entity/event accumulation, or session stability measurements were collected. Accepted build wall times and workspace/storage data are not runtime performance measurements.

## Human rehearsal package and stop conditions

`HUMAN-REHEARSAL.md` contains a draft launch/setup and ordered observation checklist, with verified existing controls and telemetry shortcuts. It is explicitly **not authorized to run**. Human testing, gameplay remediation, DEV-04B, and production integration remain out of scope until separate Director authorization.

## Required follow-up for Director

1. Decide whether an approved environment can provide the exact lockfile dependencies and qualified toolchain without modifying the lock.
2. Resolve the discrepancy between the accepted historical validator report and this checkout's observed HC-031W1 failing method, without weakening or editing historical contracts.
3. If authorized, rerun the available deterministic tests, mandatory regressions, and build; then reconsider whether a real runtime/browser/device harness is available.
4. Review fresh bot evidence before any human-playtest authorization.

No finding in this report authorizes bypassing a required check.

## DEV-04A continuation — Windows execution evidence

This addendum preserves the published blocker report at `47a9500ef034a2985882293215cab18c9c07e701` and records subsequent execution against the same authorized runtime, qualification tooling, and contract. The original source checkout was not switched or modified.

### Environment and integrity

- Runtime source: `e776bcd513e283f6f80bf2c07322e9253b4907b5`; qualification tooling: `7861b09efbc3a80155317c6a7b0f63b7fa5969a5`; contract: `CURRENT-SILT-FLOW-DEV03C-v1` / `HC-SILT-DEV03C`.
- Exact tools: Node `v22.23.5`, npm `10.9.9`, Python `3.12.10`, Playwright `1.65.3`, Microsoft Edge (`msedge` channel).
- The full and sparse candidate worktrees remained at the published `47a9500` baseline during execution. Their `package-lock.json` raw SHA-256 is `140ebe81458d2f8c0f3bc4e369967d08fc02225682a47786a6c476849a0e79d6`; LF-normalized and Git-content SHA-256 is `8008e989cf4e562d66bff81ce9e8465ae4e5f824ecaa910fc8dc9eac4b6eba65`; Git blob is `f90cb4467940e26a50e2636bd4d2ffddbce027a3`. The lockfile is unchanged.
- Reused the previously qualified DEV-03D dependency tree (`three@0.179.1`, `vite@7.1.0`) through ignored directory junctions in the two isolated worktrees. No clean `npm ci`, registry override, or dependency-manifest change was performed in this continuation.

### Fresh qualification and regression results

| Check | Result | Boundary |
|---|---|---|
| Current Silt-flow contract validator | PASS; 17 files | Explicit contract/build/source tuple |
| Contract-selection tests | PASS; 9/9 | Includes negative provenance and selection cases |
| Callback-audit fixtures | PASS; 18/18 | Source audit also passed |
| DEV-01 preflight | PASS; 10/10 | Python 3.12.10 |
| Directed-launch and Silt-flow/input suites | PASS; 33/33 | Deterministic subsystem fixtures, not live gameplay |
| Installed-route harness | PASS; 9/9 | Real InputSystem and route updates with controlled positions; not full GameRuntime scheduling |
| Selection harness | PASS; 12/12 | Controlled route-method fixtures; no renderer/authored scene |
| Release harness | FAIL; 0/8 checks reached assertions | Fixture omits constructor-owned `returnRoundTrip` (and unmount dependencies); it throws before testing the intended behaviors. This is a harness setup failure, not evidence of a gameplay defect. No harness or runtime changes were made. |
| HC-031W1 smoke | PASS | Behavioral smoke only; does not override historical hash validation |
| HC-031W1 validator | FAIL at `GatheringGroundAliveSystem.updateReactiveEncounters` | Raw extracted-method hashing is line-ending-sensitive; historical contract unchanged |
| C62 | FAIL; 8/9 provenance checks | The unchanged historical `InputSystem.js` invariant remains the failing check; dependency and build probes passed |
| Optional controller-pulse validator | BLOCKED | Required `src/morph/SignalChorusArrivalSystem.js` is absent; no bypass attempted |

Fresh full and sparse production builds both passed: 541 output files, 5,536,183 bytes each. Their path/size/per-file-SHA-256 manifest digest is `5429b1d6d2cae95685dd773c1e3fb4cdec3b2ab72462792b16cb2794acd61c75`; measured build times were 51.18 seconds full and 53.80 seconds sparse. Vite emitted its existing large-chunk advisory. The same file-count and byte totals match the previously accepted DEV-03D build, but this continuation uses the explicitly described manifest calculation.

### Live browser execution

The existing BOT1 harness ran against the actual Vite game page in Edge using browser keyboard/mouse events and read-only telemetry. Three 25-second seeded profiles (`explorer`, `reader`, `stress`; seed 11) all captured REC1 without page errors: 275, 276, and 344 events respectively; no event details were dropped. All ended in `CELL_MEMBRANE_NURSERY_001` with zero Silt route decisions. This is real runtime/input evidence for the surface baseline, not a Silt-flow loop.

The focused D11O attachment/contact harness completed 16/16 captured runs across two rounds, with 3,133 REC1 events, no runner errors, and no dropped event details. Twelve controlled Silt-cell release-input cases met the sampled support precondition and issued their predeclared inputs; the attachment trace ended with `deliberate_away_input` in 9 cases and `none` in 3. These debug-start attachment/contact observations are not directed Silt-grain launches: the recorder observed zero Silt route decisions and no Silt trajectory outcome. Indexes and a 56-file checksum manifest for the raw JSON receipts are retained under `evidence/windows-bot/`; screenshots and raw per-run traces remain in the local results directory.

The 14 requested player-loop scenarios therefore remain unqualified. In particular, live target acquisition, held identity/generation, charge and directed launch, invalid/stale aim, interruption, mount/remount, exactly-once launch, reserve recovery, repeated Silt cycles, and ordinary movement after Silt were not established by these browser runs. No CPU/memory profile or controlled frame-time/resource comparison was available. No human session was run or requested.

### Historical validator discrepancy

No historical contract or validator was changed. The validator hashes extracted method bytes without newline normalization. The Windows Git configuration has `core.autocrlf=true`: `GatheringGroundAliveSystem.js` is LF in the pinned Git blob but CRLF in the Windows worktree, so the Windows run stops at its first locked method (`updateReactiveEncounters`). The pinned `TargetingSystem.js` Git blob itself contains CRLF in `scoreCandidate`; its raw extracted hash is `1b87020e55c244ceac7aafe556ba8cac4c4882758dac0dd7f1c746fbd34e0c00`, while LF normalization produces the contract's expected `731cf308531882f12cd70c8273d2901cae4af27d24614746b9626e9030b946d3`. Thus a Linux checkout retaining the Git blob's CRLF can proceed past the LF `GatheringGroundAliveSystem` method and fail later at `TargetingSystem.scoreCandidate`, matching the previously reported first-failure difference. All eight methods match the expected values after LF normalization; this explains the OS-dependent diagnostics but does not change the required historical validator result or qualify HC-031W1.

**Disposition:** This remains a rehearsal/qualification report, not integration acceptance. Preserve all historical blockers and stop for Director review. Do not start human testing, DEV-04B, gameplay remediation, or production integration.

## DEV-04A Continuation 2 — directed gameplay bot qualification

### Authorization and scope

- Runtime source: `e776bcd513e283f6f80bf2c07322e9253b4907b5`.
- Qualification tooling: `7861b09efbc3a80155317c6a7b0f63b7fa5969a5`.
- Contract: `CURRENT-SILT-FLOW-DEV03C-v1`, expected build label `HC-SILT-DEV03C`.
- Candidate continued from `8c8f1d3831962130aa6269e89ee023971ad36235`; the original blocker report at `47a9500ef034a2985882293215cab18c9c07e701` remains preserved.
- Changes are confined to the release test fixture, test-only bot policy/runner/tests, and DEV-04A evidence and documentation. No production runtime, gameplay, contract, validator, package manifest, lockfile, CI, protected ref, or original checkout was changed.
- The candidate worktree and the separate DEV-04A sparse worktree remained isolated. The original checkout stayed at `d7517ee78361bed2c50dc726472b9a2aa099331a`; both prior stashes remain present.

### Harness and fixture results

- Added `state_aware_cycle.py` with observation parsing, a bounded objective policy, and acceptance evaluators that require observed state transitions and authoritative launch receipts. Added `silt_state_aware_browser.py`, reusing BOT1's `ReaderPolicy`, D11O's existing approach policy, Playwright keyboard input, the F8 World Object Census, and REC1 exports. Input attempts are recorded separately from accepted outcomes; runtime state is not mutated to manufacture success.
- Added ten focused policy/evaluator tests: **10/10 pass**. The tests cover bounded scans/retries/cycles, matching held identity, interruption, movement observation, and exactly-one authoritative launch receipts.
- Repaired `SILT_RELEASE_INTEGRATION1.mjs` to instantiate `SiltPressureRouteSystem` with its constructor-owned collaborators and real helper ledgers. All eight intended assertions remain; a mismatched held-generation negative case was added. Fresh result: **9/9 pass**. This is a controlled production-class fixture, not a full runtime schedule or gameplay session.
- Existing directed-launch and Silt-flow/input subsystem regressions: **33/33 pass**. Contract selection and callback-audit tests: **27/27 pass**; DEV-01 workflow preflight: **10/10 pass** under Python 3.12.10. Current scoped contract validation: **PASS**, 17 files. These checks do not establish browser gameplay.

### Browser execution and result

| Run | Evidence class | Actions / REC1 | Observed outcome | Qualification |
|---|---|---:|---|---|
| Natural, seed 4104 | Natural surface route with diagnostic observation | 27 actions; 686 REC1 events | Silt route not reached within the bound; zero Silt route decisions, zero accepted trajectories, zero verified cycles | Surface attempt only |
| Debug-assisted, seed 4107 | Existing Shift+6 controlled start, then D11O normal-input approach and bounded scans | 11 actions; 363 REC1 events | Attached to `SILT_ENTRY_SEDIMENT_SHELF_D11B`; F8 census showed no eligible candidate or held grain; stopped at `no_eligible_candidate_observed`; zero Silt route decisions, trajectories, or verified cycles | Focused debug-assisted observation only |

Both runs used real Playwright keyboard events and existing read-only observation surfaces; no controller-path simulation was available. Both REC1 exports had zero dropped event details, and both pages reported zero page errors. In both runs the browser telemetry label was `HC-031W1`, not the authorized contract build `HC-SILT-DEV03C`. The mismatch is preserved in each receipt; no label was changed and no contract conformance is claimed from those sessions.

Five earlier iterations are retained and explicitly marked exploratory. The checksummed `evidence/DEV04A-SA1-RUN-MANIFEST.json` indexes all seven run directories, 39 JSON/PNG evidence files, and their raw-byte SHA-256 hashes.

### Build and resource observations

- Fresh full and sparse production builds passed. Each emitted 541 files totaling 5,536,183 bytes. Exact dictionaries keyed by path, each containing file size and SHA-256, matched the accepted DEV-03D full and sparse manifests; the fresh full and sparse outputs also matched each other with no path, size, or content differences.
- With the qualified Node `22.23.5` / npm `10.9.9` toolchain, build wall times were 61.05 seconds full and 52.16 seconds sparse. Vite emitted its existing large-chunk advisory.
- The natural browser sample observed 897 animation callbacks, 16.433 Hz over the run, a 2,681 ms maximum callback gap, five gaps over 250 ms, and approximately 62.1 MB used JavaScript heap at the final snapshot. The debug-assisted sample observed 419 callbacks, 10.231 Hz, a 4,117.2 ms maximum gap, eight gaps over 250 ms, and approximately 74.1 MB final JavaScript heap.
- These are uncontrolled development-browser observations affected by startup, automation, telemetry, and rendering. They are not a benchmark or improvement claim. Process CPU, resident memory, controller performance, and repeated-cycle accumulation were not measured.

### Scenario acceptance and blockers

No live target acquisition, held-object identity/generation transition, charge accumulation, directed launch, invalid/stale aim rejection, charge interruption, remount, exactly-once launch, reserve recovery, repeated Silt cycle, or post-Silt ordinary-movement recovery was established. The exact coverage boundary is in `SCENARIO-COVERAGE.md`; architecture and ownership are in `OWNERSHIP-MAP.md`; resource limits and observations are in `RESOURCE-OBSERVATIONS.md`.

The historical C62 `InputSystem.js` invariant and HC-031W1 raw-hash validator findings remain open and unchanged. The optional controller-pulse validator remains blocked by missing `src/morph/SignalChorusArrivalSystem.js`. The mocked `navigator.getGamepads` subsystem fixture is not controller qualification. No human session was run or requested.

### Director disposition requested

Review the isolated test-harness implementation, fixture repair, exact receipts, and remaining contract-build mismatch. Do not treat this partial result as directed gameplay qualification. Human rehearsal, DEV-04B, gameplay remediation, production integration, protected-ref changes, history rewriting, and cleanup remain unauthorized.
