# DEV-02 Dependency and Disposition Register

**Audit baseline:** `7f03d4c879c3932cbfd424a7452869eea2ef3dd3`
**Status:** Recommendations only; no deletion or production integration authorized by this register.

| Candidate | Measured scope | Disposition | Dependency and qualification condition |
|---|---:|---|---|
| Runtime source and assets (`src/`, `public/`) | 725 files; 7,029,851 bytes | KEEP | Preserve gameplay and runtime behavior. The build succeeds with the baseline package manifest and lockfile. No gameplay changes are proposed. |
| Test/build tools and fixtures | 413 files; 2,838,009 bytes | KEEP | Determine direct and transitive test, CI, and fixture references before any move. Do not equate historical-looking names with unused dependencies. |
| Canonical build, package manifests, CI and qualification gates | Included in tracked tree | KEEP | Preserve `package.json`, `package-lock.json`, active workflows, build strategy and mandatory gates. No CI or root instruction changes are part of this pilot. |
| Canonical authority documents | 703 documentation files; 3,155,967 bytes | KEEP / CONSOLIDATE | Retain authoritative Build Strategy, current-state, dependency/qualification, schema, and approved report paths. Consolidate only after cross-reference and authority checks; preserve prior reports and provenance. |
| Historical evidence and bot recordings | 4,834 tracked files; 629,837,856 bytes; local scan includes 3,731 files / 567,765,800 bytes of results/evidence | KEEP / COMPRESS / ARCHIVE | Preserve HC, LS1, Connection, Bot, Wave, AR, MF and DD identities and all original paths in an index. The `BOT1D11L_RESULTS` sample restored losslessly, but this does not authorize removal or replacement. |
| Duplicate content | 890 repeated-blob groups; 2,567 repeated paths; 54,211,432 repeated-path bytes | CONSOLIDATE only after review | Git blob IDs identify byte-identical content, not equivalent provenance. Keep every path and provenance record in the index. Distinct blob IDs are not duplicates. |
| Recovery and patch packages | 875 tracked files; 20,556,510 bytes; local scan 20,630,560 bytes | KEEP / ARCHIVE / UNRESOLVED | Validate recovery role, patch applicability, protected refs and restoration before any migration. Do not remove recovery copies during the audit. |
| Generated output and caches | 2 tracked files; 12,820 bytes; local generated outputs/caches 543 files / 5,478,415 bytes | REGENERATE when qualified | Proposed ignore rules are in `IGNORE-PROPOSAL.md`. First prove outputs are reproducible and not consumed by runtime, tests, or historical evidence. No root ignore-file change is included. |
| Local Node dependencies | 1,347 files; 56,269,963 bytes | REGENERATE / KEEP local | `npm ci` from the exact lockfile is the authority. Candidate build reused the original dependency tree read-only through a junction; do not share a mutable install across differing lockfiles. |
| Unclassified tracked content | 2,074 files; 31,856,477 bytes | UNRESOLVED | Broad fallback category, not an action list. Needs path-level owners and dependency tracing before classification. |
| Local worktrees and temporary clones | Original, candidate, and coordination worktrees | KEEP while active | Separate worktrees share Git common storage. Do not prune worktrees or refs. Remove only explicitly approved, fully verified temporary worktrees after Director review. |
| Git objects and historical refs | Git common directory 219,442,290 bytes; 3 packs / about 203.79 MiB packed, about 1.43 MiB loose | KEEP | No ref deletion, repack/GC intended to discard objects, history rewrite, or force-push. Preserving refs means working-tree cleanup does not reclaim historical Git storage. |
| External sample archive and manifest | 7,508,160-byte ZIP plus sidecar in session files | KEEP / ARCHIVE | Keep outside the original checkout until a durable shared archive location and retrieval policy are approved. Verify its SHA-256 and sidecar before restoration. |
| GitHub repository storage | GitHub repository metadata reports 208,019 KB (about 203.1 MiB) | KEEP / UNRESOLVED | Platform metadata is not a complete billing measurement. No GitHub storage reduction is claimed; preserved refs retain prior objects. |

## Proposed lean active worktree

Use a new, non-destructive sparse worktree containing:

- runtime source/assets and required root configuration/manifests;
- active tests, fixtures, and scripts reached by build/test/CI dependency closure;
- the applicable GitHub workflows and mandatory qualification records;
- canonical Build Strategy, current-state index, schemas, dependency register, and the latest report;
- a small archive index and retrieval tooling, not historical payloads.

Do not treat this list as a sparse-checkout pattern until the dependency closure is proven. Preserve historical identities and original repository paths in the archive index. A sparse worktree changes materialization only; it does not prune refs or reduce Git object storage.

## Qualified action order

1. Establish canonical authorities and path/provenance ownership.
2. Record exact Git blob IDs and path-to-evidence mappings.
3. Build the runtime, test, CI, documentation, and historical dependency closure.
4. Validate a representative archive/restore cycle and retrieval instructions.
5. Pilot a sparse worktree in isolation and run all affected mandatory gates.
6. Submit a path-specific allowlist, rollback point, hashes, and qualification evidence for Director approval.
7. Only after explicit approval, move or remove qualified active-tree copies. Keep protected refs and all unique evidence.

**Approved deletion allowlist: none.** Classification as `REGENERATE`, `ARCHIVE`, or `CONSOLIDATE` is not authorization to delete.
