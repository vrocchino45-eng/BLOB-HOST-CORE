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

## DEV-04A Continuation 3A — runtime identity and storage/recovery audit

**Disposition requested:** Director review only. The base Continuation 3 assignment referenced by the supplied 3A context was not present in the available checkpoint or repository. This section reports only the explicit Continuation 3A scope and does not infer extra requirements.

### Runtime identity and reachability

A no-input local Edge smoke against candidate `eb65d4db043859433cd269d35cd83a06de787625` returned HTTP 200, loaded one 1280x720 canvas, and recorded no page errors. A repeat pass observed no failed requests. The first pass reported one generic console resource 404 that did not reproduce and was not attributed. The temporary Vite server was stopped, and the port was verified closed.

The smoke revealed a three-way identity mismatch: the browser document title is `HC-028A`, `src/main.js` declares build ID `HC-031W1`, and the authorized qualification contract expects `HC-SILT-DEV03C`. This is a release/qualification blocker, not evidence to relabel the app or alter the contract. No gameplay input was sent; the smoke proves page reachability only.

### Repository, local workspace, and remote storage

- GitHub readback reports 72 branches, 13 tags, 13 mutable releases, 34 release assets / 38,419,742 bytes, and repository size metadata of 214,095 KB. Mutable release assets are not treated as durable archival storage.
- The local shared object database contains 4 packs / 11,346 packed objects / 214,140 KiB and no reported garbage. No GC or pruning was run.
- MF-03 at `708ebd5` has 9,607 tracked paths / 700,399,073 bytes / 7,040 unique blobs. Candidate `eb65d4d` has 9,746 / 715,565,784 / 7,179. The difference is 139 paths / 15,166,711 bytes / 139 unique blobs. This is a Git-tree comparison, not a local disk or GitHub quota estimate.
- Local C: worktree/storage sizes, shared dependencies/caches, and volume headroom are in `STORAGE-MEASUREMENTS.json`. The original checkout remains at `d7517ee`; the two stashes remain present.
- E: has 56 root-level and 12 user-folder BLOB snapshots; no direct `E:\BLOB-HOST-CORE` worktree was found. E: has 2,538,775,691,264 free bytes. A recursive per-folder scan made no CPU progress for 1,188 seconds and was stopped; its folder-size/hash inventory is incomplete. Do not infer per-folder recoverability or select cleanup targets from names.

### Local-only and retained evidence

The unpublished `9721c416383e5b8cecbf82f29f74332ca68028e8` commit and dirty E: recovery/PI02 snapshots remain local-only and untouched. The DEV03D sparse worktree contains an untracked Python bytecode cache; it was preserved. `LOCAL-ONLY-CRITICAL.md` records these items, including an E: recovery checkout with 19 content-diff files and an unresolved 5,981-entry porcelain-status discrepancy.

The 82-entry BOT1D11L archive and sidecar match their recorded hashes: 48 entries match Git blobs byte-for-byte, 34 after newline normalization, with no mismatch. The archive is local-only, and a separate scratch extraction was not performed. C2's 56 JSON receipts match their published manifest; 46 screenshots (9,115,995 bytes) are local-only and not listed in that JSON manifest. No bulk evidence was uploaded.

### Classification and approval boundary

The dependency-aware register classifies active runtime/tests and protected refs as **KEEP**; generated build outputs/caches as **REGENERATE** only after qualification; historical evidence as **KEEP / ARCHIVE** with path/provenance retention; repeated documents as **CONSOLIDATE** only by reviewed append; and unresolved E: snapshots, mutable releases, and unique local-only material as **UNRESOLVED**. **DELETE: none recommended or approved.**

`STORAGE-OWNERSHIP-PROPOSAL.md` describes a path-preserving archive index, on-demand hash-verified scratch retrieval, candidate ignore rules, and a scoped qualification/rollback sequence. It is a proposal only. No files were deleted/moved, no archive was migrated, no refs were rewritten, no gameplay or CI was changed, and no cleanup was executed.

Actual AI context tokens and controlled runtime CPU/memory/frame-time headroom were not measured. Prior sparse-tree percentages are historical same-source DEV-03C measurements and are not represented as a new C2 result.

Evidence: [E: inventory](E-DRIVE-INVENTORY.json), [local/remote reconciliation](LOCAL-REMOTE-RECONCILIATION.json), [local-only register](LOCAL-ONLY-CRITICAL.md), [evidence retention](EVIDENCE-RETENTION-REGISTER.json), [recovery dependency map](RECOVERY-DEPENDENCY-MAP.md), [storage measurements](STORAGE-MEASUREMENTS.json), [storage ownership proposal](STORAGE-OWNERSHIP-PROPOSAL.md), and [runtime identity/reachability receipt](RUNTIME-IDENTITY-REACHABILITY.json).

**Stop at Director review.** Do not initiate human testing, DEV-04B, gameplay remediation, production integration, cleanup, archive migration, or publication of local-only raw evidence without separate authorization.

## DEV-04A Continuation 3B — preservation, reachability, and toolchain audit

**Disposition requested:** Director review. No gameplay, toolchain, dependency, global setting, cleanup, or archive changes are authorized by this audit.

### Baseline and preservation

The candidate baseline was `docs/dev-04a-candidate` at `785b185a563baf21f4333b617dfd06603e2dd4ea`, against runtime `e776bcd513e283f6f80bf2c07322e9253b4907b5`, qualification tooling `7861b09efbc3a80155317c6a7b0f63b7fa5969a`, and `CURRENT-SILT-FLOW-DEV03C-v1`. The original checkout, two prior stashes, protected refs, runtime source, manifests, active dependencies, and historical contracts were not modified.

A local-only preservation bundle was created for the Wave 1 commit and two stash commits. Its SHA-256 is `2D95319C9384B9B99EF0B1E63125A72401E2FBF82250A95E7CAEF9E4ADC1C0F6`; a separate scratch restore reproduced all three commit identities and verified 33 changed-path contents. This is local restoration evidence, not an archive migration or authorization to publish the bundle. Source reconciliation and exact paths are in `C3B-PRESERVATION-RESTORE.md`.

The E: inventory remains partial: 27 of 68 registered directories completed; 41 timed out. No folder-level size, equivalence, or cleanup conclusion is supported. Two BOT1D11L ZIPs differ in size and were not presumed identical or restored. Preserve both until hash-level comparison and restoration evidence exist.

### Browser attempt and qualification boundary

A bounded natural surface-route attempt used one real Space input in the integrated browser. Telemetry session `63f4acb6-febb-4962-925d-4de8bbe60238` recorded 45 events and 231 movement samples. No eligible Silt target, held grain, object identity/generation, or completed Silt state was observed, so no directed launch was attempted. This demonstrates surface input/reachability only; it is not Silt-loop, controller, human, or player-loop qualification.

The identity blocker remains: the document title reports `HC-028A`, runtime telemetry reports `HC-031W1`, and the scoped contract expects `HC-SILT-DEV03C`. Historical C62/HC-031W1 failures and the optional controller-pulse dependency blocker remain open. No labels, validators, contracts, or gameplay were changed.

### Toolchain, security, and compatibility findings

The qualified Node 22.23.5/npm 10.9.9/Python 3.12.10 environment was identified separately from shell defaults Node 24.14.0/npm 11.19.1/Python 3.14.3. The root lockfile's raw, LF-normalized, and Git-content hashes remain recorded and unchanged. Origin inspection found 36 of 64 root package resolutions use a non-public mirror, while the BOT1 lockfile has 3 of 3 public npm resolutions. The mirror host is omitted from this report. The effective npm configuration and a public registry request were successful, but neither proves access to the mirror; clean-install reproducibility remains unresolved. No install or lockfile modification was performed.

The read-only OSV query returned 30 matching records across five exact package/version pairs: Vite 7.1.0, PostCSS 8.5.15, nanoid 3.3.12, source-map-js 1.2.1, and pip 25.0.1. Advisory matches do not establish exploitability or runtime reachability. Vite 7.3.8 is a same-major isolated test proposal; Three.js 0.187.0 is a separate multi-release compatibility experiment. Neither was applied. Windows 10 ordinary support has ended and ESU status is unknown; current Playwright requirements specify Windows 11+, and the recorded Python Playwright environment path was not located. See `SECURITY-SUPPORT-REGISTER.md`, `VERSION-CURRENCY-MATRIX.md`, `VITE-MODERNIZATION-ASSESSMENT.md`, and `THREEJS-COMPATIBILITY-ASSESSMENT.md`.

### Storage, context, and runtime resources

The measured C: SSD had about 42.0 GB free; E: had about 2.54 TB free. Existing npm and Playwright caches were measured, but pip cache contents and the incomplete E: archive inventory were not. Prior same-source full/sparse builds emitted matching 541-file, 5,536,183-byte outputs in 61.05/52.16 seconds; these are historical, uncontrolled build timings, not runtime performance. A single host snapshot observed about 778 MiB working set for the Copilot SDK runtime and 8,953 files in the *original* open VS Code workspace. These are not controlled extension costs, Codex token usage, candidate active-file counts, or actual AI-context overhead. Controlled runtime CPU/memory/frame headroom was not measured.

The extension and hardware audits found no basis for disabling or updating extensions, moving worktrees, or claiming resource savings. Proposed isolated experiments and rollback gates are in `MODERNIZATION-TEST-PLAN.md`; none were run. Exact inventory, observations, and limitations are in `TOOLCHAIN-INVENTORY.json`, `EXTENSION-AUDIT.json`, `COPILOT-EXECUTION-ASSESSMENT.md`, `HARDWARE-STORAGE-PROFILE.json`, and `BASELINE-PERFORMANCE.json`.

### Director decisions requested

1. Keep the candidate and qualified environment unchanged; do not begin human rehearsal or DEV-04B.
2. Resolve how clean installs should access the root lockfile's non-public mirror without exposing credentials or rewriting the accepted lockfile.
3. If authorized, run Vite 7.3.8 as a separate, source-pinned security/compatibility candidate; do not combine Three.js, toolchain, or gameplay changes.
4. Treat Windows support, browser requirements, unresolved Playwright recovery, runtime identity, and incomplete E: inventory as open blockers. No cleanup, deletion, archive migration, or performance claim is approved.
