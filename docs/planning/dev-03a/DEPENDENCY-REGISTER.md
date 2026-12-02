# DEV-03A Dependency and Disposition Register

**Source baseline:** `b204f5e8b1fcade083eaa2c54efffcfb8a8a4ecd`
**Scope:** isolated Windows sparse-worktree pilot for the production build, current C62 workflow, and DEV-01 preflight. This is not a full optional-script or historical-source qualification.
**Disposition vocabulary:** KEEP, CONSOLIDATE, COMPRESS, ARCHIVE, REGENERATE, DELETE, UNRESOLVED. A sparse omission is not a deletion authorization.

## Dependency closure and qualification

| Area / exact paths | Dependency evidence and measured result | Classification |
|---|---|---|
| Runtime entry and source: `index.html`, `src/main.js`, `src/**`, `public/**` | `index.html` loads `/src/main.js`; the entry imports `GameRuntime`, whose transitive Vite graph resolved 181 modules. The equivalent full/sparse builds emitted the same 541 paths and hashes. The tree has 725 runtime/source-asset files / 7,029,851 tracked bytes. No gameplay file changed. | KEEP |
| Root build inputs: `package.json`, `package-lock.json`, Vite config and root-level build files | `npm run build` invokes Vite 7.1.0; the gate's dependency probe imports `three` and `vite`. Exact lock SHA-256: `140ebe81458d2f8c0f3bc4e369967d08fc02225682a47786a6c476849a0e79d6`. `node_modules` is a junction to the original checkout's lock-matched installation, not a second install. | KEEP manifests; REGENERATE dependencies with `npm ci` only on a qualified host |
| Active CI: `.github/workflows/blob-connection62.yml` | Windows runner, Node 22, Python 3.12, `npm ci --no-audit --no-fund`, then `python tools/connection62/run_gate.py .`; uploads `C62_RESULTS/`. Workflow is unchanged. Exact versions and `npm ci` were unavailable locally. | KEEP; UNRESOLVED exact hosted runner |
| Mandatory C62 gate: `tools/connection62/run_gate.py`, `tools/connection62/validate_provenance.py`, `scripts/auditUndefinedThisMethods.mjs` | Gate reads the package/lock, imports `three`/`vite`, runs the Vite build, audits undefined methods, and invokes provenance validation. Sparse result: dependencies/build PASS; overall FAIL. Provenance: 8/9, `src/input/InputSystem.js` hash differs from the accepted contract. Method audit reports `this.acceptFlow()`, `this.readContactSurfaces()`, `this.readPatch()` in `src/player/CoreFlowSystem.js`. Both failures were also present in the full worktree at this commit. No fallback was used. | KEEP; baseline failures remain visible |
| C62 provenance dependencies: `public/data/build/hc031w1StabilizedAimLocalContactContract.json`, `HC031W2A1_FILE_MANIFEST.json`, `BLOB_C0E2_COMPOUND_DELTA/MANIFEST.json`, `BLOB_C0E2_COMPOUND_DELTA/backups/src/player/PlayerMovementController.js`, plus locked `src/**` paths | The validator hashes the contract-locked source and validates the authorized movement/surface chains and historical backup. All dependencies are in the sparse selection. `BLOB_C0E2_COMPOUND_DELTA/` is not eligible for exclusion. | KEEP |
| DEV-01 preflight: `docs/planning/dev-01/tools/workflow_preflight.py`, `docs/planning/dev-01/tools/test-workflow-preflight.py`, associated schema/qualification documents | The focused preflight suite passed 10/10 on Python 3.14. All `docs/` are included, retaining the canonical Build Strategy, current-state index, qualification rules, and schemas. | KEEP; exact Python 3.12 qualification remains open |
| Package scripts and optional tests: all `scripts/**`, root package scripts | `package.json` defines 301 scripts; 257 unique script references were found in `scripts/`. The sparse pilot includes the whole scripts tree (413 tracked files / 2,838,009 bytes). Optional scripts and their external fixtures were not all executed or dependency-closed. | KEEP for this pilot; UNRESOLVED before any narrower checkout or cleanup |
| Historical runtime handoffs: `runtime-test-v7.7/**`, `runtime-test-v7.8/**` | 16 files / 16,041 tracked bytes. These are legacy C61 handoff/gate material. Static search found no references in `.github/`, `scripts/`, `tools/`, or `package.json`; they are not part of current C62 or DEV-01 preflight. | KEEP as historical source; sparse omission is qualified only for this pilot |
| Canonical and repeated documentation: `docs/**` | 718 files / 3,936,471 tracked bytes; retained in full. 142 exact duplicate groups touch documentation/text paths, representing 147 repeated paths / 1,313,342 repeated-path bytes. Identical Git blob IDs prove byte equality, not identical authority or provenance. | KEEP; CONSOLIDATE only after authority, links, owners, and references are verified |
| Historical evidence and bot recordings: `EVIDENCE/**`, `BOT*_RESULTS/**`, `BLOB_BOT_SERIES*/**`, historical result/report paths | 4,834 tracked files / 629,837,856 bytes; prior local inventory found 3,731 files / 567,765,800 bytes of evidence/results. Example top-level families include `EVIDENCE/` (1,214 files / 78,253,549 bytes) and `BOT1D11L_RESULTS/` (82 / 36,067,110). Preserve original paths and HC, LS1, Connection, Bot, Wave, AR, MF, and DD identities. | KEEP; COMPRESS/ARCHIVE only after shared storage, retrieval, and restore approval |
| Exact duplicate content across the tracked tree | 890 repeated-blob groups / 2,567 repeated paths / 54,211,432 repeated-path bytes. JSON/YAML-family duplicate groups are not necessarily manifests or interchangeable evidence; exact path-level provenance remains. | CONSOLIDATE only after provenance review; never collapse paths solely by hash |
| Recovery and patch packages: backups, patches, manifests, extracts | 875 tracked files / 20,556,510 bytes; prior local scan found 20,630,560 bytes. Some are direct C62 provenance inputs. Full path-level recovery dependency closure is incomplete. | KEEP; UNRESOLVED until each owner/reference and restore is qualified |
| Tracked archive packages | 13 files / 5,742,597 bytes. Additional local archive packages measured in DEV-02 were 138 files / 174,469,693 bytes. No archive package was moved. | KEEP / ARCHIVE only after verified retrieval and restore |
| Generated output and caches: `dist/**`, `**/__pycache__/**` | Sparse `dist/`: 541 files / 5,536,183 bytes; identical build outputs verified. A single 14,258-byte Python bytecode cache was generated by tests and removed from the isolated worktree. Root `.gitignore` is unchanged. | REGENERATE after exact build/test qualification |
| Dependencies: `node_modules/**` | 1,347 files / 56,269,963 logical bytes, shared via a junction to `C:\Users\vrocc_000\Documents\GitHub\BLOB-HOST-CORE\node_modules`. Not duplicated by sparse checkout. Do not share mutable installs across different lockfiles. | REGENERATE from the exact lock; KEEP local while in use |
| Unclassified tracked content | 2,074 files / 31,856,477 bytes. These paths were not all mapped to runtime, test, recovery, or historical owners. | UNRESOLVED; no allowlist |
| Local worktrees, clones, and shared Git objects | Original checkout, full DEV-02 candidate, sparse DEV-03A candidate, and separate coordination checkout remain. Git common storage is shared by worktrees; no ref or object pruning was performed. | KEEP |
| GitHub-side storage | API repository metadata returned 209,125 KB before DEV-03A publication. This is a platform metadata value, not billing or local pack size. Preserved refs/history mean no historical-object savings are projected. | KEEP / UNRESOLVED billing interpretation |
| Durable archive service and access control | BOT1D11L sample restore passed, but the ZIP/manifest remain in local session storage. No shared location, credentials, retention policy, or retrieval endpoint is approved. | UNRESOLVED; do not migrate |

## Pilot materialization and narrow future allowlist

The tested sparse patterns are `.github`, `docs`, `public`, `scripts`, `src`, `tools`, `BLOB_C0E2_COMPOUND_DELTA`, and root-level files. They materialize 2,839 tracked files / 20,252,446 Git-tree bytes. This set preserves the entire current CI/preflight/build closure while leaving historical payloads out of this working directory.

The following paths are individually identified as candidates for exclusion from a **comparable, scoped C62/preflight sparse view**, not for deletion:

1. `EVIDENCE/**`
2. `BOT1D11L_RESULTS/**` (the representative archive restore is proven, but durable remote retrieval is not)
3. `runtime-test-v7.7/**`
4. `runtime-test-v7.8/**`

The tested sparse patterns also omit other root paths, but these were not individually dependency-qualified for optional scripts or every historical workflow. Other result families, backups, patches, archived builds, and unclassified content remain KEEP or UNRESOLVED. No broad wildcard or class-based cleanup is approved. `DELETE` allowlist: **none**.

## Archive/index and retrieval requirements

For any future bundle, keep a shared index record with bundle ID, original source commit, original repository paths, Git blob IDs, SHA-256, byte length, mode, timestamp, archive member, compression format, remote storage URI, and restoration-tool version. Retrieval must download a single identified object, verify the archive checksum, verify every manifest entry before use, and restore into a temporary directory preserving original paths. Keep originals until a Director-approved shared location has passed a second restore and dependent regression gates.

The DEV-02 sample is already qualified and should not be repeated solely for this pilot:

- 82 paths / 36,067,110 original bytes; ZIP 7,508,160 bytes (79.18% reduction).
- Archive SHA-256: `57d1f2cd7b7f0490bd8b6a9a0e74918bd6e0db96ac12c013d8043d8a9ea42c09`.
- Manifest SHA-256: `6bb64edf712dc11a62d1374b939c5c6f7426443792108b6b8e26f1f2eb346da2`.
- Restore and path/hash verification: PASS, 4,056 ms.
- Archive and manifest remain only in session storage; no durable shared service has been chosen.

## Safe order and rollback

1. Preserve all original paths, refs, and current qualification state.
2. Approve an exact archive provider, capacity, access, retention, and independent restore test.
3. Trace any optional test or historical dependency before reducing its materialization.
4. Qualify sparse patterns against the relevant mandatory gates on exact supported runners.
5. Obtain a path-specific Director allowlist before any consolidation or removal.

To reverse only this sparse pilot, run `git -C <DEV-03A-worktree> sparse-checkout disable` and verify the status at the same commit. This expands the isolated worktree; it does not prune refs or objects. Do not remove the original checkout, historical paths, candidate branch, or coordination worktree. No source, gameplay, CI, Build Strategy, or qualification-gate changes are included.
