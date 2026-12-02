# DEV-03C Dependency and Disposition Register

**Source baseline:** `690f7e059a82bb8cd5a5c00cd24bc3d6921982d1`
**Scope:** exact Node 22 / Python 3.12 qualification, existing sparse materialization, C62 contract reconciliation, and a narrowly scoped static audit correction. Omission from a sparse view is not deletion approval.

## Mandatory qualification dependencies — KEEP

| Dependency | Evidence / status |
|---|---|
| Node 22 and Python 3.12 executables | Qualified side-by-side as Node `v22.23.5` / npm `10.9.9` and Python `3.12.10`; paths and provenance are in [MEASUREMENTS.json](./MEASUREMENTS.json). |
| `package.json`, `package-lock.json`, Vite config, and root build inputs | `npm ci` succeeded from the existing lockfile. Lock SHA-256 remained `140ebe81458d2f8c0f3bc4e369967d08fc02225682a47786a6c476849a0e79d6`. |
| `node_modules/three`, `node_modules/vite`, and locked transitive packages | Clean install provided all 15 packages; the C62 dependency probe passed in full and sparse worktrees. Regenerate only with the same lockfile and qualified environment. |
| `docs/planning/dev-01/tools/workflow_preflight.py` and its test | Mandatory DEV-01 preflight passed 10/10 on Python 3.12.10 in both worktrees. |
| `tools/connection62/**`, provenance manifests, HC-031W1 contract, and `BLOB_C0E2_COMPOUND_DELTA/**` | Required by C62. Provenance remains **UNQUALIFIED** because the current `InputSystem.js` hash differs from the historical unchanged-file invariant. Do not update the expected hash to force a pass. |
| `scripts/auditUndefinedThisMethods.mjs` and its regression test | Audit now verifies constructor-parameter assignment and callable values at every in-tree construction site. Eight positive/negative cases pass; unrelated undefined methods remain detectable. |
| `src/**`, `public/**`, `index.html`, and build configuration | Runtime/build graph inputs; full and sparse builds matched path-by-path and hash-by-hash. No gameplay implementation changed. |

## Active development dependencies — KEEP

- Vite, Three.js, the existing lockfile, runtime sources, public assets/data, and root build configuration.
- `.github/`, `docs/`, `scripts/`, `tools/`, `BLOB_C0E2_COMPOUND_DELTA/`, and root-level files in the retained dependency-aware active cone.
- The DEV-03B helper `tools/dev-03b/materialize_active.ps1`, which verifies linked-worktree status and exact commit before applying the existing sparse paths.
- All source/test ownership references until a path-specific static and runtime dependency closure is proven.

The measured `node_modules` tree was 1,343 files / 51,648,117 bytes. The sparse qualification worktree used a junction to that one clean install; it did not create a second dependency installation.

## Optional historical testing dependencies — KEEP / do not execute wholesale

The accepted DEV-03B static map was reused. It covers **301** package scripts, 294 distinct command-file references, 291 existing command files, 13 npm aliases (all resolve), one generated dependency target, and two missing script entrypoints. This pass did not execute all scripts or obsolete historical tests.

`EVIDENCE/**`, `BOT*_RESULTS/**`, `runtime-test-v7.7/**`, `runtime-test-v7.8/**`, prior script references, historical fixtures, stashes, and recovery packages remain preserved. Sparse omission of any such family is not deletion authorization.

## Unresolved ownership / closure — UNRESOLVED

- Two package-script entrypoints are missing: `scripts/validateHC031KSurfaceContactIntentLock.mjs` (present in preserved stash context) and `scripts/validateSignalPlainEmbodiedReadabilityHC015F.mjs` (not found in the candidate tree or retained file history).
- Static analysis found 61 unresolved import edges to 29 absent paths, seven unresolved fixture references, and 230 closures with computed/dynamic filesystem access. These findings do not establish that the surrounding scripts are obsolete.
- Silt-flow source changes at `a23981a` and `2f90256` do not establish authorization to supersede the HC-031W1 unchanged-file contract.
- GitHub release immutability/account settings, release-write permission, billing, and durable retention are not fully verifiable from anonymous reads.

## Disposition

| Classification | Current disposition |
|---|---|
| KEEP | Runtime/build/test/C62 inputs, canonical Build Strategy and planning authorities, historical source/evidence, previous candidate refs, worktrees, and both prior stashes. |
| CONSOLIDATE | None approved. Documentation authority and provenance need Director review before consolidation. |
| COMPRESS / ARCHIVE | BOT1D11L sample remains a proposed release asset only; no upload or migration. |
| REGENERATE | `node_modules/`, `dist/`, and test caches only under the existing lock and qualified process. No generated output was used as source authority. |
| DELETE | None. |
| UNRESOLVED | Historical contract supersession, missing optional script ownership, dynamic test dependencies, and archive controls. |

Sparse expansion remains reversible with `git -C <worktree> sparse-checkout disable`; it does not prune refs or shared Git objects. No original file or historical evidence was deleted.
