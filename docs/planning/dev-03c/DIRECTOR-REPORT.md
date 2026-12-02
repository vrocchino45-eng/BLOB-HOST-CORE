# DEV-03C — Mandatory Qualification and Contract Reconciliation

**Status:** Isolated candidate; pending Director review. Production qualification remains open.
**Source baseline:** `690f7e059a82bb8cd5a5c00cd24bc3d6921982d1`
**Candidate branch:** `docs/dev-03c-candidate`
**Candidate code checkpoint:** `471e972a7eb41807dd079180669aa16f7aea6bff`

## Result

The exact Node 22 / Python 3.12 environment was established side-by-side, a clean lockfile install completed, and full/sparse builds at `471e972a7eb41807dd079180669aa16f7aea6bff` produced identical 541-path SHA-256 manifests. The undefined-method audit now recognizes constructor-injected callbacks only when constructor assignment and every in-tree construction site support callable values. Its eight positive/negative regression tests pass in both worktrees.

C62 still **fails** in both worktrees: 8/9 provenance checks pass, with the sole failure remaining the historical `src/input/InputSystem.js` hash invariant. The old HC-031W1 contract was not changed and later Silt-flow source evolution is not proven to supersede it. This is a contract/provenance blocker, not a build or sparse-workspace regression.

## Lane A — Exact environment and mandatory evidence

- Node `v22.23.5`, npm `10.9.9`; Python `3.12.10`. Executable paths, download provenance, and checksum/signature results are recorded in [MEASUREMENTS.json](./MEASUREMENTS.json).
- A clean `npm ci` installed 15 packages in about 66.8 seconds. Lock SHA-256 remained `140ebe81458d2f8c0f3bc4e369967d08fc02225682a47786a6c476849a0e79d6`. Because lockfile tarballs use an inaccessible internal Artifactory hostname in this environment, installation required a temporary loopback proxy to `registry.npmjs.org`; integrity values and the lockfile were not changed.
- DEV-01 preflight passed **10/10** on Python 3.12.10 in full and sparse worktrees.
- Full and sparse production builds at the candidate code checkpoint each emitted **541 files / 5,536,183 bytes**. Their path, byte-length, and SHA-256 entries match exactly; canonical file-list SHA-256 is `6547a700a1559f887ccdcc5b04b2989bb0ddad5e1c00344d6495bd8bed9b24d1`.
- C62 was rerun in both worktrees at the candidate code checkpoint: dependency check PASS, undefined-method audit PASS, build PASS, provenance FAIL (8/9). The sole failure remains `historical_unchanged:src/input/InputSystem.js`. No mandatory check was removed or weakened.
- The production build retains the existing large-chunk warning. No gameplay runtime CPU, memory, or device-headroom profiling was performed; no runtime-resource improvement is claimed.

## Lane B — Active workspace materialization

The retained DEV-03B materializer successfully applied its established cone to an isolated linked worktree at the code checkpoint. It selects `.github`, `docs`, `public`, `scripts`, `src`, `tools`, and `BLOB_C0E2_COMPOUND_DELTA`, plus root-level files. At `471e972a7eb41807dd079180669aa16f7aea6bff`, the full worktree measured **9,667 tracked files / 713,529,336 materialized bytes**; the sparse worktree measured **2,852 / 21,211,584**. These measurements represent local file lengths with `core.autocrlf=true`; they are not Git-object or GitHub repository-size measurements. This is a materialization change only: no files, refs, or Git objects were deleted.

The qualified sparse worktree shares the exact clean-install `node_modules` through a local junction (1,343 files / 51,648,117 bytes, counted once). Each build output tree is separately 5,536,183 bytes. Rollback/expansion remains `git -C <worktree> sparse-checkout disable`. The accepted five-file coordination materialization and its clean expansion/reapplication evidence from DEV-03B are retained; this pass did not change that branch.

The existing optional-script map was reused, not rerun: 301 package scripts, 291 existing command files, two missing entrypoints, 61 unresolved import edges to 29 absent paths, seven unresolved fixture references, and 230 closures with computed/dynamic filesystem access. No optional historical tests were run.

## Lane C — HC-031W1 contract

The historical contract still records `InputSystem.js` SHA-256 `5117dc831d6dcc5be0fd9f38fc58c6a8eb125dd6f30a34c910d6ea07e669c0f1`; the current file at the candidate source is `dd4859c02f583fac51694d73019983a8bab53c4ddb5805c54ed0530da58957dc`. Commit `a23981a17e2fbaf5a40c3ec97a06c56d8b555c87` is an unpublished 33-file working-tree overlay; its records do not establish publication approval. Commit `2f90256a1047b748bf99f7aec39b70b2ed1aeffe` contains later Silt launch source and a directed-launch test, but did not update the HC-031W1 contract. No authorization establishing supersession was found.

Recommendation: retain the HC-031W1 hash and unchanged-file invariant as a historical contract; if authorized, create a separately versioned current Silt-flow contract with its own build identity, source/hash manifest, scope, and gates. Do not edit the historical expectation to make C62 pass. See [CONTRACT-RECONCILIATION.md](./CONTRACT-RECONCILIATION.md).

## Lane D — Dependency priority

Only mandatory qualification closure was prioritized. Keep the pinned lockfile, exact runtime families, Vite/Three dependencies, runtime source/assets, DEV-01 preflight, C62 inputs, and the callback-audit tests. Keep all optional script references and historical sources while their dynamic and ownership dependencies remain unresolved. The two missing script entrypoints and broader optional closure are not repaired or removed in this pass. The complete classification is in [DEPENDENCY-REGISTER.md](./DEPENDENCY-REGISTER.md).

## Lane E — Archive readiness

Anonymous GitHub API reads confirm the repository is public and has 13 releases / 34 assets / 38,419,742 asset bytes. All observed releases report `immutable: false`; no repository rulesets were returned. Classic branch protection and account/organization release settings, release-write permission, billing, and a durable retention commitment were not verified. GitHub documents a 1,000-asset-per-release cap and an individual asset limit below 2 GiB, with no total-release-size or bandwidth limit. The proposed archive tag is absent. The local BOT1D11L archive and manifest still match their proposed SHA-256 values exactly. No release, tag, upload, or migration was attempted. See [ARCHIVE-READINESS.md](./ARCHIVE-READINESS.md).

## Director decisions requested

1. Keep the HC-031W1 contract frozen as historical evidence and decide whether to authorize a distinct version-aware Silt-flow contract. Until then C62 remains unqualified.
2. Accept the isolated callback-audit parser correction and its regression coverage for review; do not interpret it as approval of the remaining C62 provenance mismatch.
3. Before any archive publication, confirm release immutability/settings, account-plan billing/retention, and permission to use a new immutable tag; retain an independent recovery copy.
4. Continue to withhold cleanup, archival migration, production adoption, merge, CI changes, and later-wave work.

IN05 remains protected; IN06 isolated-only; M01 unqualified; Wave 15 v19 gated; Wave 16 unopened. Historical HC, LS1, Connection, Bot, Wave, AR, MF, and DD identities remain preserved. The original checkout, both prior stashes, protected refs, gameplay systems, CI, and historical contract were not modified.
