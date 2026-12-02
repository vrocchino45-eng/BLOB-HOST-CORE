# DEV-03B Dependency and Disposition Register

**Source baseline:** `3753aa514dfbd92a2e681468789f030b1bcb5739`
**Scope:** retained DEV-03A active-workspace cone, static package-script dependency mapping, five-file coordination materialization, read-only C62 investigation, and a no-upload archive proposal. A sparse omission is not deletion approval.

## Active dependency closure

| Area | Evidence / dependency | Disposition |
|---|---|---|
| Runtime entry and source: `index.html`, `src/**`, `public/**` | DEV-03A traced the app entry and Vite graph; full and sparse builds emitted the same 541 paths and SHA-256 manifest. No source was changed in DEV-03B. | KEEP |
| Root build inputs: `package.json`, `package-lock.json`, Vite config and root-level inputs | The build command is `node node_modules/vite/bin/vite.js build`; the accepted lock SHA-256 is `140ebe81458d2f8c0f3bc4e369967d08fc02225682a47786a6c476849a0e79d6`. No manifest changed. | KEEP |
| Generated Node dependencies | `node_modules/vite/bin/vite.js` is a generated dependency target, not a missing tracked source file. Do not share mutable installs across different lockfiles or runtime versions. | REGENERATE from the exact lock on a qualified host |
| CI and mandatory C62 inputs: `.github/workflows/blob-connection62.yml`, `tools/connection62/**`, `scripts/auditUndefinedThisMethods.mjs`, contract and manifest inputs, `BLOB_C0E2_COMPOUND_DELTA/**` | DEV-03A exercised the gate in full and sparse worktrees; both reported the same baseline failures. The workflow pins Node 22 and Python 3.12. DEV-03B changed none of these paths. | KEEP; exact-version qualification and C62 reconciliation UNRESOLVED |
| Canonical Build Strategy, current-state and qualification documents: `docs/planning/dev-01/**` and existing planning records | Needed for authority, scopes, procedures, and qualification. All `docs/**` remain in the active cone; no authority was rewritten. | KEEP |
| Existing package scripts | Static map: 301 scripts, 294 distinct command-file references, 291 existing command files, 13 npm aliases (all resolve), one generated dependency command target, and two missing script entrypoints. | KEEP; do not prune based on the scan |
| Missing script `scripts/validateHC031KSurfaceContactIntentLock.mjs` referenced by `validate:hc031k` | Not in the candidate tree; appears in the preserved `stash@{0}` snapshot on `feature/hc031i-host-contact-ecology`. Its surrounding HC031K changes remain stashed and untouched. | UNRESOLVED; preserve stash and recover only by separate authorization |
| Missing script `scripts/validateSignalPlainEmbodiedReadabilityHC015F.mjs` referenced by `validate:signal-plain-embodied-readability` | Not present in the candidate tree or retained file history. Its package reference is not proof of an active mandatory dependency. | UNRESOLVED; do not repair or delete during this audit |
| Optional-script local imports and fixtures | Static scan found 61 unresolved import edges to 29 distinct absent paths, none present in retained Git history, plus 7 unresolved fixture references. 230 script closures include computed or otherwise non-literal filesystem access. | UNRESOLVED; do not execute obsolete tests or remove their surrounding source/evidence |
| Historical evidence and bot recordings: `EVIDENCE/**`, `BOT*_RESULTS/**`, related families | Full Git history and all named identities remain present. BOT1D11L has a verified local archive sample, but no shared copy. | KEEP; COMPRESS/ARCHIVE only after approval and independent restore |
| Repeated documentation and hash-identical files | Identical content does not establish interchangeable authority or historical provenance. The DEV-02/03A duplicate inventory remains the evidence source. | KEEP; CONSOLIDATE only after path/owner/reference review |
| Recovery packages, backups, patches, and manifests | Some are direct provenance inputs; the broader optional-script and recovery closure is incomplete. | KEEP; UNRESOLVED until path-specific restore/dependency qualification |
| Build output and caches | DEV-03A matched full/sparse outputs; no DEV-03B output was generated. | REGENERATE only after exact build/test qualification |
| Local worktrees and stashes | Original, DEV-02, DEV-03A, DEV-03B, and coordination worktrees are retained. Two pre-existing stashes contain HC031K/HC031I changes; neither was applied or dropped. | KEEP |
| Git objects, refs, and GitHub storage | Sparse checkout does not remove shared objects or refs. No pruning, force-push, or history rewrite occurred. | KEEP |

## Static optional-script map

The reproducible scanner is `tools/dev-03b/map_package_scripts.py`; its output is `OPTIONAL-SCRIPT-MAP.json`. It reads package commands, npm aliases, static relative imports, and literal filesystem paths. It executes no package script or test.

The scan traversed 435 local files. Its unresolved counts reflect static limitations and stale paths, not a conclusion that every referenced test is obsolete. Relative imports to absent modules do not appear in the retained refs; computed paths, data-driven reads, subprocess behavior, environment branches, and runtime-loaded data still require targeted qualification before shrinking optional test or fixture paths.

## Sparse materialization and cleanup boundary

The retained active cone is `.github`, `docs`, `public`, `scripts`, `src`, `tools`, `BLOB_C0E2_COMPOUND_DELTA`, and root-level files. The helper `tools/dev-03b/materialize_active.ps1` refuses a primary checkout, a dirty worktree, or a commit mismatch before applying it.

The previously qualified C62/preflight-only sparse omissions are `EVIDENCE/**`, `BOT1D11L_RESULTS/**`, `runtime-test-v7.7/**`, and `runtime-test-v7.8/**`. They remain in Git. Other optional-script, archive, backup, patch, and historical dependencies are not fully closed.

| Classification | Candidate / action |
|---|---|
| KEEP | All active build/runtime/test/gate inputs, all historical source/evidence, existing stashes, refs, and worktrees |
| REGENERATE | `node_modules`, build outputs, and generated caches, only after pinned toolchain/lockfile qualification |
| CONSOLIDATE | Repeated documents only after authority and provenance review; no current consolidation |
| COMPRESS / ARCHIVE | BOT1D11L sample as a proposed GitHub Release asset only; no upload |
| UNRESOLVED | Optional script closure, the two missing package targets, C62 contract drift, exact runtimes, release settings/access/cost |
| DELETE | None |

## Rollback and qualification

`git -C <worktree> sparse-checkout disable` restores full materialization without removing refs or objects. The coordination worktree uses non-cone exact-file patterns for the five communication records; its measured expansion and reapplication passed with clean status. No original file or historical source was deleted. No future cleanup is approved until the exact path is dependency-closed, archive restoration is independently qualified, and the relevant mandatory gates pass on supported runtimes.
