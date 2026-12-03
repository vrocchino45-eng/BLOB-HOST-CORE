# DEV-04A — Silt-flow Integration Rehearsal

**Disposition requested:** Director review only  
**Rehearsal date:** 2026-12-03  
**Human playtest:** Not authorized; do not launch or request participants before Director review.

## Decision summary

The isolated source and contract identity are verified, and source-only qualification checks pass. The requested continuous gameplay rehearsal was **not achieved**: the pinned worktree has no installed dependencies, the lockfile's configured private package host could not resolve during clean install, and the available Silt harnesses stop at module loading because `three` is unavailable. The production build likewise cannot start because Vite is absent. No full `GameRuntime` bot session, browser/device input session, repeated gameplay run, or live resource profile was obtained.

Accordingly, this is a blocker report, not a gameplay acceptance report. Prior DEV-03D deterministic suite receipts are included only as historical unit-test evidence; they do not substitute for this rehearsal. Stop here for Director review.

## Authorized snapshot and isolation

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
