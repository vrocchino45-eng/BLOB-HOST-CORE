# Storage ownership and convergence proposal

## Ownership boundaries

| Material | Canonical owner | Proposed classification | Required guard |
|---|---|---|---|
| Runtime source, active assets, current contracts and tests | Git commit/tree with exact source and tooling refs | KEEP | Preserve every protected and historical ref; no gameplay changes for storage work |
| Git object database and local-only commit | Shared local Git repository | KEEP / UNRESOLVED | No GC, pruning, reset, rewrite, or push of unpublished commit without Director disposition |
| Generated `dist/` build outputs | Reproducible build from a pinned source/toolchain | REGENERATE | Only after full/sparse path, size, and per-file hash equivalence is proven |
| `node_modules` | Qualified local dependency owner, shared by worktree junction only when compatible | KEEP / REGENERATE | Match lockfile hashes, Node/npm, platform and verified package versions; do not treat as committed source |
| npm and Playwright caches | User-level shared caches | KEEP | Shared ownership; no project-only deletion or savings attribution |
| Browser receipts and screenshots | Evidence register with exact source, run identity, path, size and SHA-256 | KEEP / ARCHIVE | Preserve unique provenance; no raw upload or migration in this pass |
| Repeated documentation and manifests | Existing canonical report/manifest paths | CONSOLIDATE only by reviewed append | Preserve source authority, prior versions and original paths in the index |
| E: Wave/MF/AR/HC/Connection snapshots and temporary clones | Local historical workspaces | KEEP / UNRESOLVED | Deep inventory, ref/dirt check, hash comparison and restoration evidence required before any reclassification |
| Backup/patch packages and the BOT1D11L archive | Original local package plus sidecar | ARCHIVE / KEEP | Verify all entries and restore into empty scratch before relying on recovery; no migration here |
| Cache files such as Python `__pycache__` | Regenerable local output | REGENERATE | Preserve existing dirty entry during audit; add ignore rules only after checking existing policy |
| Any candidate for deletion | None | DELETE: none approved | Director approval plus exact hash, restore, build and regression qualification |

## Shared archive index and on-demand retrieval

Propose one versioned index with one row per original path and fields for historical identity, originating commit/ref, evidence family, original relative path, byte length, raw SHA-256, archive identifier, compression format, and restoration status. Keep the index in the appropriate isolated documentation candidate; do not relocate original evidence paths.

An eventual retrieval tool should accept an exact index ID, fetch one archive, validate path safety and archive/sidecar hashes, extract only selected paths into a new scratch directory, and verify every raw hash before making the material available. It must not overwrite an existing checkout, silently normalize line endings, or mark content restored when only its manifest was retrieved.

GitHub releases are not currently an immutable archive authority: all 13 observed releases were mutable. A separate immutable retention backend and restore test require Director selection and approval. No archive upload or migration is requested by this proposal.

## Content identity and provenance

Git tree counts distinguish path repetition from unique blob content: MF-03 has 9,607 paths / 7,040 unique blobs; the C2 candidate has 9,746 / 7,179. The repeated-path difference is 2,567 in both trees. Those equal blobs are content-identical at Git object level, but paths and historical provenance remain distinct and must not be deduplicated without a path-preserving index.

For the 82-entry BOT1D11L ZIP, 48 entries matched Git blobs byte-for-byte and 34 matched after newline normalization; there were no content mismatches. No whole-E: or full-local-filesystem hash-deduplication pass completed. Identical content is not proof that historical provenance is redundant.

## Proposed ignore rules (review only; no file changed)

First compare these candidates with the repository's existing `.gitignore` and allowlisted evidence outputs. Add only missing rules after confirming no intended fixture, source, manifest, screenshot, or archived evidence is covered:

```gitignore
node_modules/
dist/
.vite/
__pycache__/
*.py[cod]
playwright-report/
test-results/
*.log
*.tmp
```

Do not ignore `docs/planning/**/evidence`, manifests, source fixtures, qualification outputs, or historical identity records. Ignore proposals do not authorize deleting files already present.

## Scoped implementation order and rollback

1. **Inventory first:** finish the bounded E: folder-by-folder read, inspect exact clone refs/statuses, hash named archives, and record unresolved/dirty worktrees. Stop on any new unique or modified source.
2. **Authority and index:** Director selects the canonical index and archive owner; preserve original paths and identifiers.
3. **Restore qualification:** test one archive into a new empty scratch directory and compare exact raw hashes. Keep both source and restored copy until approval.
4. **Build qualification:** from one exact commit and qualified toolchain, compare full/sparse outputs by path, size, and SHA-256; verify required regression coverage.
5. **Proposed active-tree changes:** approve only specific candidates, one group at a time; update documentation/index first. Do not alter gameplay, protected refs, historical refs, contracts, or CI.
6. **Rollback:** retain the pre-change refs, manifests, archives and original paths; restore by exact indexed path/hash. If any mismatch occurs, stop and restore only to a separate scratch workspace.
7. **Cleanup:** none during this audit. Any future deletion requires separate Director authorization after successful restore, reproducible build, and relevant regression qualification.

## Expected improvements and limits

The previously accepted DEV-03C same-source pair measured 70.498% fewer tracked files and 97.027% fewer tracked bytes in its sparse tree. This is a historical reference, not a measured improvement for the current DEV-04A C2 commit. Re-measure both cones at the same commit before using those percentages as a current projection.

Actual AI context tokens, active IDE indexing cost, runtime CPU/memory, and frame-time headroom were not measured. Workspace file/byte counts are not substitutes for those measurements. Current C: and E: free capacity is recorded separately in `STORAGE-MEASUREMENTS.json`.
