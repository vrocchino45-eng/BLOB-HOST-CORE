# DEV-02A/B Director Report

**Status:** Completed locally; pending Director review. No production integration, cleanup, or history modification performed.
**Source baseline:** `7f03d4c879c3932cbfd424a7452869eea2ef3dd3`
**Candidate branch:** `docs/dev-02a-b-candidate`
**Coordination branch:** `coordination/blob-current` (separate publication)
**Original checkout preserved:** `feature/f1-flow-silt-circuit` at `d7517ee78361bed2c50dc726472b9a2aa099331a`.

## Executive result

DEV-02A's work-order schema and shared preflight pilot passed its available validation and demonstrated materially lower source-retrieval overhead with equivalent pinned-content coverage. DEV-02B measured the exact planning tree, original workspace, Git object store, dependencies, generated output, evidence and recovery packages. One historical bot-results family was archived outside the checkout, restored into a temporary directory, and verified path-by-path and hash-by-hash.

No evidence was deleted, no gameplay or CI was changed, and no protected ref was altered. Cleanup recommendations remain proposals. No candidate cleanup allowlist is approved. The initial coordination records are being published separately on `coordination/blob-current`; that branch must not be merged into production.

## Execution deviation

During worktree setup, one command briefly switched the original checkout away from `feature/f1-flow-silt-circuit` and then switched it back. The original reflog records both transitions. Its HEAD is again `d7517ee78361bed2c50dc726472b9a2aa099331a`, its working tree is clean, and no tracked files or pre-existing refs were changed. This was a deviation from the isolation instruction and is disclosed for review.

## DEV-02A — execution-efficiency pilot

- Draft 2020-12 schema meta-validation and proposed work-order validation passed. Five negative cases were rejected: missing required field, extra property, invalid mode, malformed commit, and over-limit capture.
- Existing preflight tests passed **10/10** on Python 3.11 and 3.14. Added negative coverage for invalid scope, stale receipts, changed dependencies, and missing mandatory gates.
- A portability defect was fixed in the preflight matcher: `PurePosixPath.full_match` was unavailable on Python 3.11. The replacement is component-aware and keeps `*` from matching across path separators.
- Seven matched rounds read the same 12 pinned blobs / 50,136 bytes and returned identical content. Legacy retrieval used 12 subprocesses per round, median 3,126.30 ms; shared batch retrieval used one subprocess, median 221.74 ms: **91.67% fewer subprocesses** and **92.91% lower measured retrieval time**. Timing excludes human interpretation, network, tests, and CI.
- The baseline package and lockfile blob IDs matched the original checkout. Two candidate builds using the existing `node_modules` completed with identical 541 output paths and SHA-256 values, totaling 5,536,183 bytes. Existing Vite >500 kB chunk advisory remains.
- Current workflow pins Windows, Node 22, and Python 3.12. This host had Node 24.14 and Python 3.14 (additional Python 3.11); exact Node 22/Python 3.12 execution was unavailable. The supported version constraints and nearby interpreter tests are consistent with the runner, but the exact hosted runner remains **unverified**. No workflow was modified or dispatched.
- Local session usage telemetry was available but spans the broader conversation and cannot isolate DEV-02A/B: 53 calls, 5,154,550 input tokens (including 4,949,376 cache-read tokens), and 109,124 output tokens. It is not a comparable pilot-level AI-efficiency metric. No runtime CPU, memory, or gameplay headroom measurement was available.

## DEV-02B — storage and dependency audit

| Scope | Measured baseline |
|---|---:|
| Exact tracked tree at `7f03d4c` | 9,639 blobs; 701,030,087 logical bytes |
| Unique Git blob content | 7,072 blobs; 646,818,655 unique bytes |
| Repeated paths | 890 groups / 2,567 repeated paths; 54,211,432 repeated-path bytes |
| Original local checkout filesystem scan | 10,806 files; 1,104,990,859 logical bytes, including `.git` |
| Original checkout excluding `.git` | 10,480 files; 885,548,569 logical bytes |
| Isolated candidate worktree | 11,543 files; 774,514,083 logical bytes; includes shared `node_modules` junction and 5.55 MB generated output |
| Coordination worktree | 9,640 files; 712,151,899 logical bytes |
| Git common object/ref storage | ~219.44 MB; 3 packs (~203.79 MiB) and ~1.43 MiB loose objects |
| Local `node_modules` | 1,347 files; 56,269,963 bytes |
| Local generated outputs/caches | 543 files; 5,478,415 bytes |
| Local historical evidence/results | 3,731 files; 567,765,800 bytes |
| Local ZIP/archive packages | 138 files; 174,469,693 bytes |
| Local recovery/patch packages | 875 files; 20,630,560 bytes |
| GitHub repository size metadata | 208,019 KB (~203.1 MiB); platform-reported metadata only |

The tracked-tree categories are: runtime/assets 725 files / 7,029,851 bytes; test/build tools 413 / 2,838,009; documentation 703 / 3,155,967; historical evidence/results 4,834 / 629,837,856; recovery/patch packages 875 / 20,556,510; archive packages 13 / 5,742,597; generated output 2 / 12,820; unresolved 2,074 / 31,856,477.

MF-03's stated 9,607 files / ~700.4 MB / 7,040 unique blobs differs from this later exact DEV-01 checkpoint by +32 tracked files and +32 unique blobs. Inventory uses metadata-only filesystem traversal and exact Git object IDs; logical lengths are not allocated disk-block measurements. `STORAGE-INVENTORY.json` contains the complete path/hash/category detail.

The original checkout, candidate, and coordination directories total 2,591,656,841 logical bytes when naively summed. The candidate's dependency junction shares the original 56,269,963-byte `node_modules`, so the approximate unique local total is 2.535 GB, plus the 7.51 MB archive and 39 KB sidecar in session storage. Candidate/coordination `.git` files are worktree pointers; the common object store is counted once in the original checkout. Their working-tree logical bytes are greater than the exact Git tree because checkout filters/line endings and generated files affect materialized size. Git emitted harmless “garbage found” warnings for per-worktree `refs` directories during count-objects; no cleanup or ref change was attempted.

### Archive qualification

`BOT1D11L_RESULTS` was selected as one representative historical evidence family. The lossless ZIP contains 82 original paths / 36,067,110 bytes; archive size is 7,508,160 bytes (**20.82% of source size; 79.18% reduction**). Packaging took 1,953 ms; restoration and verification took 4,056 ms. Restoration passed with every path and content hash matching. The sidecar records original paths, Git blob IDs, SHA-256 values, sizes, modes, and mtimes. Exact archive SHA-256:

`57d1f2cd7b7f0490bd8b6a9a0e74918bd6e0db96ac12c013d8043d8a9ea42c09`

Manifest SHA-256:

`6bb64edf712dc11a62d1374b939c5c6f7426443792108b6b8e26f1f2eb346da2`

The archive and manifest remain outside both repository checkouts in session storage. They are qualification artifacts, not shared durable storage; the existing repository evidence and any existing ZIP were left untouched. `ARCHIVE-INDEX-PROPOSAL.json` describes the index key and restoration command. Retrieval is not operational for other agents until a shared archive location is approved.

## Before/after projections and resource boundaries

- **Current active tree:** 9,639 files / 701.03 MB logical tracked content.
- **Selected family only:** externalizing the 82 source paths could reduce the materialized tree by at most 82 files / 36.07 MB; the separate archive costs 7.51 MB plus manifest in archive storage. This is not approved, and no such reduction was applied.
- **Upper-bound category scenario, not an allowlist:** removing all classified historical evidence and recovery/patch packages would leave 3,930 files / 50.64 MB. This 59.2% file / 92.8% tracked-byte reduction is unsafe to assume because dependencies and provenance are not yet qualified.
- **Broad path-class floor, not a complete worktree:** runtime/assets plus test/build tools total 1,138 files / 9.87 MB, excluding docs, configuration, CI, and unresolved paths; it is not a usable approved active tree.
- **GitHub/Git object storage:** projected savings are **zero** while protected refs and history are retained. The archive is external; committing it would add the compressed payload to GitHub rather than reclaim historical objects.
- **Sparse checkout:** recommended as an isolated, reversible materialization pilot after dependency closure. It does not reduce shared Git objects, and missing build/test/docs inputs must be restored by sparse-checkout expansion or archive retrieval.
- **Build/runtime resources:** build output reproducibility is established, but runtime CPU/memory, player-device performance, and headroom are not measured. No claim is made that repository-size work improves gameplay performance.
- **AI context:** no comparable task-level token benchmark is available. The only local session aggregate above is contaminated by prior conversation and cache behavior.

## Structure and cleanup recommendation

The dependency-aware register is `DEPENDENCY-REGISTER.md`. The proposed lean worktree keeps runtime source/assets, root manifests/configuration, dependency-closed tests/fixtures/scripts, active workflows and mandatory gates, canonical authority documents, and a compact archive index/retrieval tool. Historical files remain path-addressable through the index; content hashes do not erase provenance.

Proposed classifications are KEEP for runtime and required gates; CONSOLIDATE for redundant documentation only after authority/cross-reference checks; COMPRESS/ARCHIVE for qualified historical evidence; REGENERATE for proven build outputs/caches/dependencies; DELETE for **none**; UNRESOLVED for unclassified paths and any candidate without dependency/provenance proof. Ignore patterns are proposals only. No root `.gitignore`, `AGENTS.md`, CI, or gameplay changes are included.

### Rollback and qualification

Keep the original checkout and all refs unchanged. For any future sparse-worktree pilot, record the starting commit and sparse patterns, run build/tests/docs/mandatory gates, then remove only that isolated worktree or expand its sparse patterns to roll back. For any future archive migration, retain the original paths until a second restoration from the approved shared location matches the full manifest and tests that consume the evidence pass. Director must approve a path-specific allowlist before any deletion. No history rewrite, ref pruning, force-push, or merge is permitted.

Protected status remains: **IN05 protected; IN06 isolated-only; M01 unqualified; Wave 15 v19 gated; Wave 16 unopened.** Historical HC, LS1, Connection, Bot, Wave, AR, MF, and DD identities remain preserved.

## Communication bridge and publication scope

`coordination/blob-current` is a separate branch from the same planning baseline. It contains compact CURRENT, INBOX, OUTBOX, STATUS and Director-report records with assignment provenance and evidence references. Publication is limited to this communication branch; do not merge it into production. The DEV-02 candidate remains local pending Director review because DEV-01's proposed publication is `none`.

## Candidate files and qualification results

The exact file list is recorded in `CHANGED-FILES.json`. Candidate changes are:

- modified DEV-01 `workflow_preflight.py` and focused tests;
- DEV-02 inventory, archive/restore, content-read benchmark and schema-validation tools;
- storage, build, archive and content-read evidence JSON;
- archive-index and ignore proposals;
- this report and dependency register;
- pinned schema-validator requirements.

Generated Python cache directories and `dist/` output are excluded from the candidate. The candidate commit remains local for Director review.

**Test results:** schema validations pass; preflight 10/10 on Python 3.11 and 3.14; two reproducible builds; archive restoration and all hashes pass; seven matched retrieval rounds pass. **Unresolved:** exact hosted Node 22/Python 3.12 execution, full runtime resource headroom, dependency closure for all historical/recovery files, and durable shared archive storage.

**Decision requested:** approve the report and communication bridge; separately decide whether to qualify a sparse-worktree pilot and authorize any future path-specific active-tree changes. No cleanup is requested or executed here.
