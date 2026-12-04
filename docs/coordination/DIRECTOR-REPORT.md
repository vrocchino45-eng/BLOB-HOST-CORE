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
