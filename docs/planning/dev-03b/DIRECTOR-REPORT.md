# DEV-03B - Workspace Convergence and Baseline Qualification

- **Mode:** Convergence / audit / qualification
- **Source baseline:** `3753aa514dfbd92a2e681468789f030b1bcb5739`
- **Candidate branch:** `docs/dev-03b-candidate`
**Result:** Bounded documentation, static dependency mapping, and reversible coordination sparse-checkout pilot. No production source, cleanup, archive upload, or merge.

## Director summary

DEV-03A's qualified sparse cone is retained in a new isolated worktree. DEV-03A's original measurement was against `b204f5e` (2,839 / 9,654 files; 20,252,446 / 701,810,591 tracked bytes). DEV-03B re-counted the exact requested source commit `3753aa5`: its four added DEV-03A evidence documents bring the full tree to 9,658 files / 701,840,269 bytes and the same cone to 2,843 files / 20,282,124 bytes (70.56% fewer files; 97.11% fewer tracked bytes). The `b204f5e..3753aa5` diff is documentation-only, so the accepted 541-file full/sparse build manifest and DEV-01 preflight 10/10 remain applicable to unchanged build inputs. DEV-03B did not repeat these tests or claim a new build.

The coordination checkout was measured before conversion at 9,645 filesystem files / 712,165,575 logical bytes. Non-cone sparse checkout materialized exactly the five communication records (5 tracked files / 13,676 bytes; 6 filesystem files / 13,778 bytes including `.git`). Disabling sparse checkout restored all 9,644 tracked files with a clean status; the exact five-file selection was then reapplied and verified clean. This changes only the local materialization. The branch and history remain intact.

The static package-script map covers all 301 `package.json` scripts without executing tests. It records 294 distinct command-file references: 291 existing files, one generated `node_modules/vite` target, and two missing script entrypoints. One missing entrypoint is present in the preserved `stash@{0}` snapshot; the other has no corresponding file in retained history. The map also records 61 unresolved local-import edges to 29 absent paths, 7 unresolved fixture references, and dynamic filesystem access that cannot be closed statically. These findings make optional-script closure incomplete; they are not permission to remove scripts, fixtures, or historical source.

The C62 findings are separated into two causes:

- The locked `InputSystem.js` hash belongs to the HC-031W1 contract introduced at `8e95e3a`. The same bytes occur at `e23a792` and `59d4e30`. Later committed source revisions `a23981a` and `2f90256` changed that file for Silt-flow behavior; the current file at the candidate baseline hashes to `dd4859c0...`. This is a committed-history / contract-drift conflict, not an unexplained sparse-checkout change. C62 remains unqualified until the Director decides whether the HC-031W1 lock is a historical snapshot or a current invariant.
- `this.readPatch()`, `this.acceptFlow()`, and `this.readContactSurfaces()` are constructor-injected callbacks in `CoreFlowSystem`, supplied by the single `GameRuntime` construction site. Their implementations resolve to `RegionalTerritoryExpansion.readFlowPatch`, `RegionalTerritoryExpansion.acceptFlow`, and the initialized/pushed `hcCrawlableSurfaceMeshes` array. The current undefined-method script does not recognize constructor-assigned callback properties. No runtime defect was established; a narrowly scoped audit-parser correction is recommended, not an allowlist or gate bypass.

Node 22 and Python 3.12 are unavailable (local versions: Node 24.14.0, npm 11.19.1, Python 3.14.3 and 3.11). No clean `npm ci` or exact-version qualification was run. Existing GitHub Release assets are publicly readable; 13 releases / 34 assets / 38,419,742 bytes were observed. All 13 report `immutable: false`; release-write permission, billing terms, and repository immutability settings remain unverified. The BOT1D11L bundle is proposed only; no upload or migration occurred.

## Lane results and blockers

1. **Active workspace:** the DEV-03A cone and its evidence are retained. The isolated materialization helper checks that its target is a clean linked worktree at the expected commit before applying the qualified paths. Exact Node 22/Python 3.12 and clean-lockfile qualification remain blocked. No package scripts, optional tests, or historical tests were executed.
2. **Communication checkout:** exact five-file selection, clean status, expansion to all 9,644 tracked files, and reapplication were verified. Expansion is `git -C <coordination-worktree> sparse-checkout disable`; the five-file patterns are recorded in the measurements and status record.
3. **C62:** no runtime source or gate was edited. Keep the provenance mismatch visible pending Director disposition of the historical contract. Treat the three method-audit findings as parser limitations for injected callbacks and retain a blocking audit until a sound parser fix is qualified.
4. **Archive:** the local BOT1D11L ZIP and sidecar hashes were recomputed and match the accepted DEV-02 proof. GitHub Releases are a feasible public retrieval option, but retention is manually controlled and existing releases are mutable. A new dedicated tag and assets require approval, release-setting confirmation, and an independent fresh download-and-restore test.

## Build Strategy and Convergence Rules

- **Pass mode / purpose:** Convergence / Audit / Qualification; reduce local materialization and report dependency and provenance limits without changing the playable slice.
- **Allowed scope:** isolated worktree materialization, static mapping, read-only source-history tracing, measurement, and documentation/helper scripts on the candidate and coordination branches.
- **Forbidden scope:** gameplay/runtime edits, feature additions, CI or root-instruction changes, deleting/disabling source or evidence, protected-ref changes, archive upload, production integration, or history rewrite.
- **Systems locked:** all gameplay systems, Build Strategy, current-state authority, protected refs, and mandatory qualification gates.
- **Files inspected:** package manifests/scripts and local import targets; C62 workflow, validator, contract, and audit; `CoreFlowSystem`, `GameRuntime`, `RegionalTerritoryExpansion`, and `SiltPressureRouteSystem`; coordination records; and the prior archive manifest/restore tool.
- **Implementation tasks:** retain the accepted sparse cone, generate the optional-script map, add a guarded materialization helper, qualify the five-file bridge selection, and publish evidence only on isolated branches.
- **Delete/disable targets:** none. Sparse omissions are local materialization only.
- **Acceptance/regression evidence:** exact source baseline and 2,843-file cone verified; five-file coordination checkout expanded to all 9,644 tracked files and reapplied cleanly; DEV-03A build/preflight evidence reused only because the intervening source commit adds four planning documents and no build/runtime inputs. C62 remains visibly unqualified; no game acceptance claim is made.
- **Visual/feel targets:** not applicable; no playable-slice or input behavior change was authorized.
- **Next pass:** none until Director review and separate authorization for any remediation, archive publication, or cleanup.

## Storage, resources, and overhead

The current DEV-03B sparse worktree scanned 2,852 files / 21,198,476 logical bytes including its eight candidate evidence/helper files and `.git` pointer; it has no `node_modules` or build output and is not itself a clean-install build qualification. Sparse checkout does not reduce shared Git objects, GitHub repository storage, or the other full worktrees. GitHub's repository metadata reported 209,431 KB at measurement time; this is platform metadata, not a billing or exact pack-size figure. Local Git common storage is separately recorded in `MEASUREMENTS.json`. The five-file coordination measurement is a logical-size comparison, not allocated NTFS blocks; no checkout, stash, ref, or evidence was removed.

An OS snapshot showed 50,041,327,616 bytes free on C: and 17,657,634,816 bytes free physical memory across 8 logical processors. This is host headroom only, not a game-runtime CPU, memory, or device-performance qualification. Administrative time and controlled AI-context savings were not established. Available session token telemetry is an aggregate spanning earlier work and is not a matched DEV-03B comparison.

## Dependency-aware dispositions

- **KEEP:** root package/lock inputs, `.github/`, runtime source/assets, all current scripts/tools/docs, C62 provenance inputs, `BLOB_C0E2_COMPOUND_DELTA`, all protected refs, historical evidence, both existing stashes, and all prior worktrees.
- **REGENERATE:** `node_modules`, build outputs, and caches only after exact supported-runtime and lockfile qualification. No install or cleanup was performed.
- **CONSOLIDATE:** repeated documentation only after source authority, ownership, references, and historical provenance are verified. No documents were removed or merged.
- **COMPRESS / ARCHIVE:** the BOT1D11L sample is a release-asset proposal only. Keep the source files until an approved independent retrieval and restore succeeds.
- **UNRESOLVED:** missing optional script dependencies, computed fixture paths, exact Node/Python qualification, C62 contract disposition, release write access/immutability/billing, and runtime performance headroom.
- **DELETE:** none.

The only path-specific sparse materialization exclusions remain the previously qualified C62/preflight pilot paths `EVIDENCE/**`, `BOT1D11L_RESULTS/**`, `runtime-test-v7.7/**`, and `runtime-test-v7.8/**`. This is not a general optional-test closure or deletion allowlist. No new path is approved for deletion, archive migration, or permanent consolidation.

## Rollback and decision requested

To expand the DEV-03B or coordination worktree without changing refs, run `git -C <worktree> sparse-checkout disable` and verify the expected commit and clean status. Reapplying the active cone uses `tools/dev-03b/materialize_active.ps1`; reapplying the bridge selection uses the five exact patterns in `MEASUREMENTS.json`. If a published communication record needs correction, append a normal commit; do not rewrite history or force-push.

**Director decisions requested:** review the isolated candidate; determine whether the HC-031W1 InputSystem hash is a historical snapshot or an active invariant; authorize any audit-parser correction separately; and approve or decline the Release-asset proposal. No adoption, deletion, archive upload, gameplay change, CI modification, root-instruction change, production merge, or history rewrite is requested or performed.

IN05 remains protected; IN06 isolated-only; M01 unqualified; Wave 15 v19 gated; Wave 16 unopened. Historical HC, LS1, Connection, Bot, Wave, AR, MF, and DD identities remain preserved.

Detailed evidence: [dependency register](DEPENDENCY-REGISTER.md), [measurements](MEASUREMENTS.json), [optional package-script map](OPTIONAL-SCRIPT-MAP.json), [Release proposal](ARCHIVE-RELEASE-PROPOSAL.json), and [changed-files manifest](CHANGED-FILES.json).
