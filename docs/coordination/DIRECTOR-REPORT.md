# DEV-03D — Coordination Checkpoint

- **Source baseline:** `e776bcd513e283f6f80bf2c07322e9253b4907b5`
- **Candidate:** [`docs/dev-03d-candidate`](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/tree/docs/dev-03d-candidate) at [`7861b09efbc3a80155317c6a7b0f63b7fa5969a5`](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/commit/7861b09efbc3a80155317c6a7b0f63b7fa5969a5)
- **Status:** Published; pending Director review. No production adoption or follow-on assignment is requested.

The isolated current Silt-flow contract passed explicit source/build/contract validation and 9 selection/provenance tests. Callback-audit hardening retained the eight prior fixtures, added ten adversarial fixtures, passed 18/18, and the full source scan passed. DEV-01 preflight passed 10/10 in both worktrees; directed Silt launch passed 11/11; Silt-flow/input regressions passed 22/22. Full and sparse builds matched all 541 output paths and hashes (5,536,183 bytes).

Historical HC-031W1 and C62 remain unqualified: the unchanged historical InputSystem hash fails, and `validate:hc031w1` still reports `GatheringGroundAliveSystem.updateReactiveEncounters` hash drift. The optional controller-pulse validator remains blocked by missing `src/morph/SignalChorusArrivalSystem.js`. Human/bot regression remains required before integration.

Director review is requested for the narrow current-contract supersession boundary and callback-audit correction. No gameplay, CI, lockfile, historical contract, protected ref, archive, or original checkout was changed. No production merge, cleanup, history rewrite, or subsequent wave was initiated. IN05 remains protected; IN06 isolated-only; M01 unqualified; Wave 15 v19 gated; Wave 16 unopened.

Canonical evidence: [DEV-03D Director report](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/7861b09efbc3a80155317c6a7b0f63b7fa5969a5/docs/planning/dev-03d/DIRECTOR-REPORT.md), [qualification](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/7861b09efbc3a80155317c6a7b0f63b7fa5969a5/docs/planning/dev-03d/QUALIFICATION.json), [current contract](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/7861b09efbc3a80155317c6a7b0f63b7fa5969a5/docs/planning/dev-03d/CURRENT-SILT-FLOW-QUALIFICATION-CONTRACT.json), [contract reconciliation](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/7861b09efbc3a80155317c6a7b0f63b7fa5969a5/docs/planning/dev-03d/CONTRACT-RECONCILIATION.md), [development re-entry](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/7861b09efbc3a80155317c6a7b0f63b7fa5969a5/docs/planning/dev-03d/DEVELOPMENT-REENTRY.md), and [changed-files manifest](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/7861b09efbc3a80155317c6a7b0f63b7fa5969a5/docs/planning/dev-03d/CHANGED-FILES.json).

## DEV-04A continuation — Director review requested

- **Authorized source:** `e776bcd513e283f6f80bf2c07322e9253b4907b5`
- **Qualification tooling:** `7861b09efbc3a80155317c6a7b0f63b7fa5969a5`
- **Contract:** `CURRENT-SILT-FLOW-DEV03C-v1`
- **Preserved initial blocker report:** `docs/dev-04a-candidate` at `47a9500ef034a2985882293215cab18c9c07e701`
- **Updated candidate:** `docs/dev-04a-candidate` at `8c8f1d3831962130aa6269e89ee023971ad36235`
- **Coordination baseline:** `coordination/blob-current` at `e12203aa8c5e90903b5d0a53c90f74f2179a8d03`

The accepted Windows environment was recovered (Node 22.23.5, npm 10.9.9, Python 3.12.10); raw, LF-normalized, and Git-content lockfile hashes were reconciled without changing the lockfile. Current-contract validation, callback audit (18/18), DEV-01 preflight (10/10), directed/input subsystem suites (33/33), installed-route (9/9), selection (12/12), and full/sparse production builds passed. Full and sparse builds matched 541 outputs and 5,536,183 bytes.

Real Edge browser evidence consists of BOT1 surface-input sessions (3/3 captured) and a focused D11O attachment/contact matrix (16/16 captured across two rounds). D11O recorded 9 `deliberate_away_input` detach reasons and 3 `none` among 12 preconditioned inputs, but both browser harness families recorded zero Silt route decisions. They do **not** establish the requested directed Silt target/charge/launch/recovery loop. No human session was run or requested.

The Windows/Linux HC-031W1 diagnostic discrepancy is explained by raw CRLF hashing: Windows `core.autocrlf=true` first fails on the converted LF `GatheringGroundAliveSystem` method; the pinned `TargetingSystem.scoreCandidate` Git blob itself contains CRLF and fails on an LF-preserving checkout. All eight methods match expected hashes after LF normalization, but the historical validator still fails and remains unchanged. C62 still fails its historical `InputSystem.js` invariant. The optional controller-pulse validator remains blocked by missing `SignalChorusArrivalSystem.js`; the separate release harness fixture also fails before its assertions.

**Disposition requested:** Director review of DEV-04A continuation only. Keep historical findings open; do not begin human testing, DEV-04B, gameplay remediation, production integration, cleanup, or history changes.

Evidence: [DEV-04A report](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/8c8f1d3831962130aa6269e89ee023971ad36235/docs/planning/dev-04a/DIRECTOR-REPORT.md), [scenario coverage](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/8c8f1d3831962130aa6269e89ee023971ad36235/docs/planning/dev-04a/SCENARIO-COVERAGE.md), [bot receipts](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/8c8f1d3831962130aa6269e89ee023971ad36235/docs/planning/dev-04a/BOT-RECEIPTS.json), and [raw JSON receipt manifest](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/8c8f1d3831962130aa6269e89ee023971ad36235/docs/planning/dev-04a/evidence/windows-bot/BOT-RUN-FILE-MANIFEST.json).

## DEV-04A Continuation 2 — Director review only

- **Candidate:** [`docs/dev-04a-candidate`](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/tree/docs/dev-04a-candidate) at [`eb65d4db043859433cd269d35cd83a06de787625`](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/commit/eb65d4db043859433cd269d35cd83a06de787625), continued normally from `8c8f1d3831962130aa6269e89ee023971ad36235`.
- **Fresh remote readback:** verified all 55 candidate changed-path blobs at `eb65d4db043859433cd269d35cd83a06de787625` and all five coordination records at `f5f020a73c87049685ebd1cafd0ac981048835dd`.
- **Preserved blocker report:** `47a9500ef034a2985882293215cab18c9c07e701`.
- **Authorized source / tooling / contract:** `e776bcd513e283f6f80bf2c07322e9253b4907b5` / `7861b09efbc3a80155317c6a7b0f63b7fa5969a5` / `CURRENT-SILT-FLOW-DEV03C-v1` (`HC-SILT-DEV03C`).
- **Test-only changes:** state-aware BOT1/D11O-compatible browser runner and policy tests; repaired `SILT_RELEASE_INTEGRATION1` fixture. No gameplay, contract, validator, package manifest, lockfile, CI, or protected-ref changes.
- **Results:** state-aware tests 10/10; release fixture 9/9 with eight original assertions retained; Silt subsystem regressions 33/33; contract/audit tests 27/27; DEV-01 preflight 10/10; current contract validation 17 files. Fresh Node 22.23.5/npm 10.9.9 full and sparse builds matched every output path, size, and SHA-256 (541 files, 5,536,183 bytes each).
- **Browser boundary:** natural seed 4104 did not reach Silt; debug seed 4107 reached the entry shelf but no eligible candidate or held grain. Both recorded zero Silt decisions, trajectories, and verified cycles. The browser build label was `HC-031W1`, not `HC-SILT-DEV03C`; these runs do not qualify the directed player loop.
- **Evidence:** [Director report](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/eb65d4db043859433cd269d35cd83a06de787625/docs/planning/dev-04a/DIRECTOR-REPORT.md), [scenario coverage](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/eb65d4db043859433cd269d35cd83a06de787625/docs/planning/dev-04a/SCENARIO-COVERAGE.md), [bot receipts](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/eb65d4db043859433cd269d35cd83a06de787625/docs/planning/dev-04a/BOT-RECEIPTS.json), [changed-files manifest](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/eb65d4db043859433cd269d35cd83a06de787625/docs/planning/dev-04a/CHANGED-FILES.json), and [state-aware run manifest](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/eb65d4db043859433cd269d35cd83a06de787625/docs/planning/dev-04a/evidence/DEV04A-SA1-RUN-MANIFEST.json).

Historical C62/HC-031W1 findings and the optional controller-pulse dependency remain open. No human session was run or requested. Stop at Director review; do not initiate human testing, DEV-04B, gameplay remediation, or production integration.

## DEV-04A Continuation 3A — Director review only

- **Candidate:** [`docs/dev-04a-candidate`](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/tree/docs/dev-04a-candidate) at [`785b185a563baf21f4333b617dfd06603e2dd4ea`](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/commit/785b185a563baf21f4333b617dfd06603e2dd4ea), continued normally from `eb65d4db043859433cd269d35cd83a06de787625`.
- **Scope:** Read-only runtime identity/reachability, local C:/E: workspace and Git storage, GitHub reconciliation, and retained evidence/recovery ownership. No gameplay, CI, contract, lockfile, protected ref, archive migration, cleanup, human test, or bulk evidence upload.
- **Runtime smoke:** Local Edge returned HTTP 200 and rendered one 1280x720 canvas without page errors. The document title is HC-028A, `src/main.js` declares HC-031W1, and the current contract expects HC-SILT-DEV03C. This is reachability only; the directed player loop remains unqualified.
- **Storage:** GitHub reports 72 branches, 13 tags, 13 mutable releases, and 34 assets / 38,419,742 bytes. MF-03 and C2 candidate tree counts are 9,607 / 700,399,073 bytes / 7,040 unique blobs and 9,746 / 715,565,784 bytes / 7,179 blobs. Local C: worktree and shared-store figures are documented separately.
- **E: boundary:** 56 root-level and 12 user-folder BLOB snapshots were inventoried by name. The recursive measurement stalled without output and was stopped after 1,188 seconds; per-folder file/byte/hash totals are unresolved. Dirty recovery and PI02 worktrees, the unpublished Wave 1 commit, both stashes, local-only screenshots, and the BOT1D11L archive are preserved.
- **Evidence:** [Director report](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/785b185a563baf21f4333b617dfd06603e2dd4ea/docs/planning/dev-04a/DIRECTOR-REPORT.md), [E: inventory](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/785b185a563baf21f4333b617dfd06603e2dd4ea/docs/planning/dev-04a/E-DRIVE-INVENTORY.json), [storage measurements](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/785b185a563baf21f4333b617dfd06603e2dd4ea/docs/planning/dev-04a/STORAGE-MEASUREMENTS.json), [local-only register](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/785b185a563baf21f4333b617dfd06603e2dd4ea/docs/planning/dev-04a/LOCAL-ONLY-CRITICAL.md), and [changed-files manifest](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/785b185a563baf21f4333b617dfd06603e2dd4ea/docs/planning/dev-04a/CHANGED-FILES.json).

**Disposition:** Review at Director level. No deletion, archive restoration, migration, gameplay, human testing, DEV-04B, or production integration is requested. Candidate commit `785b185a563baf21f4333b617dfd06603e2dd4ea` and bridge commit `9936a76ea19b02b3b92688d767251b6ecfa4dd3c` were freshly read back; all ten candidate blobs and five bridge-record blobs matched their local Git blobs.

## DEV-04A Continuation 3B — Director review only

- **Candidate:** [`docs/dev-04a-candidate`](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/tree/docs/dev-04a-candidate) at [`079fbff33ad6b5dc64d62089d70f97a28496889d`](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/commit/079fbff33ad6b5dc64d62089d70f97a28496889d), continued normally from `785b185a563baf21f4333b617dfd06603e2dd4ea`.
- **Baseline:** runtime `e776bcd513e283f6f80bf2c07322e9253b4907b5`, qualification tooling `7861b09efbc3a80155317c6a7b0f63b7fa5969a5`, contract `CURRENT-SILT-FLOW-DEV03C-v1`; original blocker report `47a9500ef034a2985882293215cab18c9c07e701` remains preserved.
- **Preservation:** The local-only bundle SHA-256 verified; three commit identities and 33 changed-path contents were restored in scratch. E: scan remains 27/68 completed; no removal, migration, or raw archive publication.
- **Browser boundary:** One natural surface Space input produced 45 telemetry events and 231 movement samples. No eligible Silt target or held grain was observed; no directed launch was attempted. This is not player-loop qualification. The HC-028A / HC-031W1 / HC-SILT-DEV03C identity mismatch remains open.
- **Toolchain finding:** Qualified Node 22.23.5/npm 10.9.9/Python 3.12.10 and unchanged lockfile hashes were verified. The root lockfile has 36/64 resolved URLs using a non-public mirror; BOT1 has 3/3 public npm URLs. Public registry connectivity does not verify mirror access, and clean-install reproducibility remains unresolved. The mirror hostname is deliberately omitted.
- **Security/support:** OSV returned 30 matching records across five exact package/version pairs. Vite 7.3.8 and Three.js 0.187.0 remain isolated proposals only. Windows 10 ESU and Playwright's Windows 11+ requirement are open compatibility concerns.
- **Resources:** Historical full/sparse builds matched 541 outputs / 5,536,183 bytes in 61.05 / 52.16 seconds. These timings are uncontrolled build measurements, not runtime performance. Actual AI context use and controlled runtime CPU/memory/frame headroom were not measured.
- **Evidence:** [Director report](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/079fbff33ad6b5dc64d62089d70f97a28496889d/docs/planning/dev-04a/DIRECTOR-REPORT.md), [changed-files manifest](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/079fbff33ad6b5dc64d62089d70f97a28496889d/docs/planning/dev-04a/CHANGED-FILES.json), [preservation and restore](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/079fbff33ad6b5dc64d62089d70f97a28496889d/docs/planning/dev-04a/C3B-PRESERVATION-RESTORE.md), [runtime observation](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/079fbff33ad6b5dc64d62089d70f97a28496889d/docs/planning/dev-04a/RUNTIME-IDENTITY-REACHABILITY.json), [toolchain inventory](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/079fbff33ad6b5dc64d62089d70f97a28496889d/docs/planning/dev-04a/TOOLCHAIN-INVENTORY.json), [security/support register](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/079fbff33ad6b5dc64d62089d70f97a28496889d/docs/planning/dev-04a/SECURITY-SUPPORT-REGISTER.md), and [modernization plan](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/079fbff33ad6b5dc64d62089d70f97a28496889d/docs/planning/dev-04a/MODERNIZATION-TEST-PLAN.md).

**Disposition:** Director review only. No human testing, DEV-04B, gameplay remediation, production integration, tool upgrade, dependency install, archive migration, cleanup, or history/ref modification was performed.

The candidate and coordination bridge were freshly retrieved from GitHub. All 15 candidate changed-path blobs matched the published candidate commit, and all five communication records matched the published bridge commit.

## DEV-04A Functional Integration Recovery — Director review

- **Isolated candidate:** [`recovery/dev04-functional`](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/tree/recovery/dev04-functional) at [`883c75844610509c738f6ad39c6a6535090e742e`](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/commit/883c75844610509c738f6ad39c6a6535090e742e), based on PI02 source checkpoint `2f90256a1047b748bf99f7aec39b70b2ed1aeffe`.
- **Lineage finding:** DEV-04A candidate `079fbff33ad6b5dc64d62089d70f97a28496889d` descends from PI02 and has the identical production `src/` tree (`ca6aeebcd4a0d4a08cd4a38040c8558357229ed9`). The suspected partial-runtime omission is disproven; no gameplay patch was recovered or needed.
- **Results:** two builds matched at 541 outputs / 5,536,183 bytes; PI02 11/11, F1 Silt flow 22/22, CH01/02/03 24/11/29, B5 Grave/Core 7/7, B5 Flow reserve 9/9, held-motion 16/16, CC01 residual recovery 35/35, and controlled CC01 browser run 34 checks passed. These do not establish natural Silt launch or human acceptance.
- **Limitations:** no physical controller was detected; runtime build labels remain HC-028A / HC-031W1 / HC-SILT-DEV03C; the test shell used Node 24/npm 11; no human session or actual human recording occurred. Historical validators and the optional controller dependency remain open.
- **Scope:** report-only; no gameplay, protected state, archive, dependency, stash, or historical ref changed. Later Wave 15 work was not merged. Stop at Director review.
- **Evidence:** [Director report](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/883c75844610509c738f6ad39c6a6535090e742e/docs/planning/dev-04a-functional-recovery/DIRECTOR-REPORT.md) and [changed-files manifest](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/883c75844610509c738f6ad39c6a6535090e742e/docs/planning/dev-04a-functional-recovery/CHANGED-FILES.json).
- **Fresh remote readback:** candidate commit `883c75844610509c738f6ad39c6a6535090e742e` matched both candidate file blobs; coordination commit `d8d2435906e49844f0793ab28c5f8c11f9504b69` matched all five coordination-record blobs.

## E: Drive Development Archive publication

The selected archival tranche was published privately and read back from GitHub.
The archive documents its source scope and material still held locally. Current development authority and qualification are unchanged.

- [Private archive repository](https://github.com/vrocchino45-eng/BLOB-DEVELOPMENT-ARCHIVE)
- [Master archive index](https://github.com/vrocchino45-eng/BLOB-DEVELOPMENT-ARCHIVE/blob/edaa18ab8bede56d910475ba74c549c5667cba09/MASTER-ARCHIVE-INDEX.md)
- [Machine-readable index](https://github.com/vrocchino45-eng/BLOB-DEVELOPMENT-ARCHIVE/blob/edaa18ab8bede56d910475ba74c549c5667cba09/MASTER-ARCHIVE-INDEX.json)
- [Verified ZIP release](https://github.com/vrocchino45-eng/BLOB-DEVELOPMENT-ARCHIVE/releases/tag/e-drive-2026-12-05)

## DEV-04A Functional Reconnection 01 — Director review only

- **Candidate:** [`recovery/dev04-functional`](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/tree/recovery/dev04-functional) at [`a629e15a22ca8899ca0f7bc4eb5f564e3e9b4c99`](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/commit/a629e15a22ca8899ca0f7bc4eb5f564e3e9b4c99), based on cumulative PI02/DEV-04A source `2f90256a1047b748bf99f7aec39b70b2ed1aeffe`; historical comparison `e23a792bb55cc64c6fd42a9cf62bd9859c276cca`.
- **Gameplay changes:** NearWorld and CoreFlow are enabled by default in this candidate, independently disabled with `?nearWorld=0` and `?flow=0`; B3 resistance remains opt-in. Normal Silt play now displays flow feedback and held-grain acquisition/push/pull/directed-release guidance. Controls document the keyboard/controller Near/Far toggle. Existing geometry, physics thresholds, manipulation mechanics, historical WC01 instructions, and production source outside this candidate remain unchanged.
- **Validation:** Focused Node suite passed **61/61**; production build passed. A no-query browser startup reached Surface Wake and displayed the Near/Far control hint. No physical gamepad was detected. Natural Surface-to-Silt reachability and a directed player interaction remain unproven.
- **Human handoff is blocked:** telemetry JSON was generated with the expected schema and `telemetry.exported` event, but no saved browser download/file was exposed. MediaRecorder produced WebM chunks that Chromium could not decode (`DEMUXER_ERROR_COULD_NOT_OPEN`). No human session was run; do not hand over controls until saved telemetry export and usable recording are verified.
- **Disposition:** Review the isolated functional improvement and handoff blockers. No production merge, protected-ref change, history rewrite, dependency upgrade, archive cleanup, or human test was performed.
- **Evidence:** [Director report](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/a629e15a22ca8899ca0f7bc4eb5f564e3e9b4c99/docs/planning/dev-04a-functional-recovery/DIRECTOR-REPORT.md) and [changed-files manifest](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/a629e15a22ca8899ca0f7bc4eb5f564e3e9b4c99/docs/planning/dev-04a-functional-recovery/CHANGED-FILES.json).
- **Remote readback:** Candidate HEAD `a629e15a22ca8899ca0f7bc4eb5f564e3e9b4c99` and all eight changed-path blobs match GitHub. All five coordination-record blobs match at bridge commit `d1f11bfb531eb7ee25a023d78d1781d6b8006523`.

## Functional Convergence 02

The Director’s accepted Functional Reconnection 01 foundation remains at a629e15a22ca8899ca0f7bc4eb5f564e3e9b4c99.
The isolated candidate adds authored Silt grain contact through the existing route and trajectory owners.
The mounted test observed an actual sediment hit while the Porosity Shelf remained selected. Material and receipt accounting passed.
All 61 reconnection, 9 PI03 and 98 regional tests passed, along with the static Hub check, production build, and normal Surface Wake browser startup.
Controller verification of the new hit and natural approach remains pending. No production merge.

- [Published candidate](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/tree/83daf977d77f8496f9c6078eca5fb9941988d855)
- [Review report](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/83daf977d77f8496f9c6078eca5fb9941988d855/docs/planning/fc02/DIRECTOR-REPORT.md)
- [Changed files and source hashes](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/83daf977d77f8496f9c6078eca5fb9941988d855/docs/planning/fc02/SOURCE-MANIFEST.json)
- [Test results](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/83daf977d77f8496f9c6078eca5fb9941988d855/docs/planning/fc02/TEST-RESULTS.json)
- [Surface Wake controller run sheet](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/83daf977d77f8496f9c6078eca5fb9941988d855/docs/planning/fc02/PLAYTEST.md)

## Functional Convergence 03-P

The FC02 playable foundation remains at 83daf977d77f8496f9c6078eca5fb9941988d855.
FC03-P connects mounted Silt acquisition, carry, launch and recovery to authoritative route state and ordinary session export.
The recovered PI04 two-grain solver retains its original development opt-in and fixed-surface priority.
The candidate passed its focused and carried-forward guards, regional and ecology regressions, and production build.
Physical controller experience, sustained support and attachment, and calibrated energy admission remain separate.

- [Published candidate](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/tree/e39dd39e38656528c0f40d1ff16fa4e0db2080e8)
- [Versioned shared material contract for Copilot](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/e39dd39e38656528c0f40d1ff16fa4e0db2080e8/docs/planning/fc03-p/MATERIAL-INTERACTION-CONTRACT.md)
- [Director report](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/e39dd39e38656528c0f40d1ff16fa4e0db2080e8/docs/planning/fc03-p/DIRECTOR-REPORT.md)
- [Changed files and source hashes](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/e39dd39e38656528c0f40d1ff16fa4e0db2080e8/docs/planning/fc03-p/SOURCE-MANIFEST.json)
- [Test results](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/e39dd39e38656528c0f40d1ff16fa4e0db2080e8/docs/planning/fc03-p/TEST-RESULTS.json)

## Functional Convergence 03-C

The separate FC02-based candidate adds an authoritative launch-ready hint and
direction cue, plus bounded owner-receipt telemetry. The existing controls and
physics owners are unchanged. Mounted flow/contact tests passed 35/35, the
complete directed-launch suite 14/14, and the contact/export recheck 12/12; the
production build passed. These runs overlap and are not independent acceptance
counts. Rendered readability, audio, physical-controller feel and controlled
recording-overhead comparison remain open.

FC03-P and FC03-C have not been integrated: both touch Silt route and telemetry
owners. Reconcile them to one observer and verify the combined result before
human testing. A mistaken local fetch with prune removed two stale
remote-tracking pointers; the report records surviving local historical
branches and the unknown former pointer values. No remote branch was deleted.

- [Published FC03-C candidate](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/tree/860a967996bd0c43ef45d37d0fc7bd70c4e89574)
- [Comparison, sensory contract, changed files, limitations and incident](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/860a967996bd0c43ef45d37d0fc7bd70c4e89574/docs/planning/fc03-c/DIRECTOR-REPORT.md)

## FC03-I1 — Director review only

The isolated FC03-P-based candidate selectively integrates FC03-C's
charge/readiness guidance and receipt-backed sensory cues while retaining one
physical owner and one deduplicated telemetry observer. Combined regressions
passed 219/219; the Hub static contract, production build and normal no-query
Surface Wake smoke passed. Natural Surface-to-Silt access, physical controller
experience, rendered Near/Far readability, listening level and human acceptance
remain unqualified. The embedded browser recording comparison was inconclusive
(unfocused throttling and zero encoded bytes), so no recording-overhead claim
is made. No human test or production merge was started.

- Isolated branch: [`candidate/fc03-i1`](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/tree/candidate/fc03-i1) at `7cfa2b7f9d92a148bf33719a2a6f30af28076d7c`.
- [Director report](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/7cfa2b7f9d92a148bf33719a2a6f30af28076d7c/docs/planning/fc03-i1/DIRECTOR-REPORT.md)
- [Changed-files manifest](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/7cfa2b7f9d92a148bf33719a2a6f30af28076d7c/docs/planning/fc03-i1/CHANGED-FILES.md)
- [Regression results](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/7cfa2b7f9d92a148bf33719a2a6f30af28076d7c/docs/planning/fc03-i1/TEST-RESULTS.md)

## FC03-I2 — Director review only

The isolated I1-based candidate selectively integrates the published P2
ledger-backed inventory projection into the existing Silt interaction
publication. The current material identity snapshot is reused; no second
physical owner, inventory writer, or telemetry observer was added. The
maintained suite passed 221/221, the Hub static contract passed 5/5, and the
production build passed.

Normal no-query startup loaded Surface Wake. A bounded normal-input attempt
did not reach Scar, Hub, or Silt; the unread packet/fold readiness gate remained.
The pinned authored-Silt entry test passed as fixture evidence only and does
not prove continuous traversal. The browser Shift+T attempt produced no
observable download event, so an actual saved telemetry JSON remains
unverified. Human testing was not started; production and protected gates were
not changed.

- Isolated branch: [`candidate/fc03-i2`](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/tree/candidate/fc03-i2) at `a87895a60217bc83433b60f0d3cef5d567088fd3`.
- [Director report](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/a87895a60217bc83433b60f0d3cef5d567088fd3/docs/planning/fc03-i2/DIRECTOR-REPORT.md)
- [Integration manifest](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/a87895a60217bc83433b60f0d3cef5d567088fd3/docs/planning/fc03-i2/INTEGRATION-MANIFEST.json)
- [Qualification results](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/a87895a60217bc83433b60f0d3cef5d567088fd3/docs/planning/fc03-i2/TEST-RESULTS.md)
- [Player test sheet](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/a87895a60217bc83433b60f0d3cef5d567088fd3/docs/planning/fc03-i2/PLAYTEST-SHEET.md)

## FC04-A / FC04-V1 — Director reconciliation

Codex FC04-A `e47a6fcdaff9c70da5b7a02e8df9af0429675c79` completed the shared
engineering audit. It found that the current launch mechanics use indirect
camera-derived aim, attention/lock/custody are separate, and presentation
competes at the commitment moment. The audit preserved one owner per
input/target/material/result and did not implement a remap.

Copilot FC04-V1 `c0d76916c49281b8064f3ac76fe6ab18419b914a` now reconciles:

- all five acts have proposed development spaces;
- Act I and Act V are the organic/primitive conformance pair;
- the universal controller proposal retains existing mappings while separating
  movement, look, aim, selection, custody, force and commit;
- the universal HUD proposal prioritizes target, custody, aim, charge,
  release, contact and actual outcome;
- no gameplay, input, targeting, physics, material or telemetry runtime changed;
- no human test or production merge was initiated.

- [FC04-A engineering audit](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/e47a6fcdaff9c70da5b7a02e8df9af0429675c79/docs/planning/fc04-a/DIRECTOR-REPORT.md)
- [FC04-V1 Director report](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/c0d76916c49281b8064f3ac76fe6ab18419b914a/docs/planning/fc04-v1/DIRECTOR-REPORT.md)
- [FC04-A / FC04-V1 reconciliation](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/c0d76916c49281b8064f3ac76fe6ab18419b914a/docs/planning/fc04-v1/FC04-A-RECONCILIATION.md)
- [Five-act matrix](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/c0d76916c49281b8064f3ac76fe6ab18419b914a/docs/planning/fc04-v1/FIVE-ACT-MATRIX.md)
- [Universal controller proposal](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/c0d76916c49281b8064f3ac76fe6ab18419b914a/docs/planning/fc04-v1/UNIVERSAL-CONTROLLER-SPEC.md)
- [Universal HUD proposal](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/c0d76916c49281b8064f3ac76fe6ab18419b914a/docs/planning/fc04-v1/UNIVERSAL-HUD-SPEC.md)

Director reconciliation is required before any implementation work order,
controller remap, Act V runtime, Act I/Act V integration or human acceptance run.

## FC04-C — Visual lock and convergence

The independent Copilot FC04-C candidate `18d83d889f603cb720c3e81558acd461c14db240`
publishes a Universal HUD, D-pad menu architecture, controller/HUD mapping,
five-act visual development matrix, interaction sensory grammar and
keep/replace/disable register. It adds only documentation and a matched Act I/
Act V SVG reference.

- [FC04-C Director report](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/18d83d889f603cb720c3e81558acd461c14db240/docs/planning/fc04-c/DIRECTOR-REPORT.md)
- [Universal HUD](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/18d83d889f603cb720c3e81558acd461c14db240/docs/planning/fc04-c/UNIVERSAL-HUD.md)
- [D-pad menu](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/18d83d889f603cb720c3e81558acd461c14db240/docs/planning/fc04-c/DPAD-MENU.md)
- [Five-act visual matrix](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/18d83d889f603cb720c3e81558acd461c14db240/docs/planning/fc04-c/FIVE-ACT-VISUAL-MATRIX.md)
- [Act I / Act V reference](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/18d83d889f603cb720c3e81558acd461c14db240/docs/planning/fc04-c/ACT-I-ACT-V-COMPARISON.svg)

No runtime source, controller map, physics, targeting, material, energy,
telemetry, human test or production merge changed. Joint FC04-B/FC04-C
integration requires Codex's accepted controller/interface contract and a
Director work order.

## FC04-I-V — Act I classification correction

The integrated Copilot candidate `2536c846ece360372557ab2b2e5c9ef86f5080c2`
corrects the runtime Act label and visual-profile selection. Surface, Scar,
Hub, Grave, Vascular, Silt, Comb and Aperture are Act I. Act II, III and IV
remain gated development spaces. Act V remains gated until a source-authored
mount, real material/contact and return exist.

- [Correction report](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/2536c846ece360372557ab2b2e5c9ef86f5080c2/docs/planning/fc04-i-v-correction/DIRECTOR-REPORT.md)
- [Correction test results](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/2536c846ece360372557ab2b2e5c9ef86f5080c2/docs/planning/fc04-i-v-correction/TEST-RESULTS.json)
- [Capture manifest](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/2536c846ece360372557ab2b2e5c9ef86f5080c2/docs/planning/fc04-i-v-correction/CAPTURE-MANIFEST.json)

Evidence: 7/7 direct tests, 11/11 integrated/mounted-Silt tests, production build
PASS, and live captures showing Act I normal, four menu families and mounted
Silt/charge. No human playtest or production merge.

## FC04-C implementation continuation

The independent implementation candidate
`1af6502f5b77084b5d3663f7f7811a6c21aaea67` adds runtime presentation:

- read-only interaction readout and large contextual outcome state;
- one D-pad Host/Core/View/Relationships menu framework;
- existing-status-page integration;
- presentation-only Act I–V state and five-act spatial profiles;
- Act V primitive geometry gated by an authorized mount;
- 640×360, 960×540 and 1280×720 rendered captures.

Verification: 21/21 focused presentation/Silt tests passed and production build
passed 186 modules. No gameplay physics, controller remap or human playtest was
added. FC04-B ownership remains unresolved for explicit aim, shoulder/RS
arbitration, aim-owned launch and any D-pad/control reconciliation.

## FC04-I2-V — Parallel Five-Act Visual Development

Candidate `d7e815da05d373f7f37670c5464fba858312ecd2` keeps Act I as the active
production geography and publishes named Act II–IV development status in the
Host menu. Act II is the expanded sandbox geography: Arrival Shelf Fields,
Signal Plains, Membrane Ridges, Gathering Grounds, Bloom Storm Basin, Charge
Span, Grave Expanse, Host Route Overlook and Helix Vista.

Act III and IV remain gated source plans. Act V remains primitive and requires
an authorized mount and paired return. Existing input, physics, targeting,
material and telemetry owners were not changed.

- [Director report](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/d7e815da05d373f7f37670c5464fba858312ecd2/docs/planning/fc04-i2-v/DIRECTOR-REPORT.md)
- [Test results](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/d7e815da05d373f7f37670c5464fba858312ecd2/docs/planning/fc04-i2-v/TEST-RESULTS.json)
- [Capture manifest](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/d7e815da05d373f7f37670c5464fba858312ecd2/docs/planning/fc04-i2-v/CAPTURE-MANIFEST.json)

Verification: 12/12 mounted/presentation tests passed, 187-module build passed,
and runtime captures show Act I, the five-act Host readout and mounted Silt.
No human playtest or production merge.

## FC04-I3-V — Geographic and Sensory Convergence

Candidate `e30a9dfd538055e35678ad6dff6ca56edb339b86` extends the shared
geography presentation against the FC04-I2 runtime. It preserves Act I as
the active production path and publishes the named Act II–IV development
regions as gated, source-linked work.

- [Director report](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/e30a9dfd538055e35678ad6dff6ca56edb339b86/docs/planning/fc04-i3-v/DIRECTOR-REPORT.md)
- [Geographic source register](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/e30a9dfd538055e35678ad6dff6ca56edb339b86/docs/planning/fc04-i3-v/GEOGRAPHIC-SOURCE-REGISTER.json)
- [Test results](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/e30a9dfd538055e35678ad6dff6ca56edb339b86/docs/planning/fc04-i3-v/TEST-RESULTS.json)
- [Capture manifest](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/e30a9dfd538055e35678ad6dff6ca56edb339b86/docs/planning/fc04-i3-v/CAPTURE-MANIFEST.json)

Verification: 8/8 focused tests, 12/12 mounted/presentation suites, 190-module
build and runtime captures showing Act I, Host geography and Silt mount.
Mirror entry was attempted but not reached because the menu remained open;
it is not claimed as a human or runtime acceptance. Act V remains gated.
