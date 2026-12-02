# DEV-03A — Active Workspace Convergence Pilot

**Mode:** Convergence / qualification
**Source baseline:** `b204f5e8b1fcade083eaa2c54efffcfb8a8a4ecd`
**DEV-01 planning baseline:** `7f03d4c879c3932cbfd424a7452869eea2ef3dd3`
**Candidate branch:** `docs/dev-03a-candidate`
**Result:** Sparse build and selected mandatory checks were exercised; no cleanup or production integration was performed.

## Director summary

The cumulative DEV-02 diff was reconciled against the DEV-01 baseline: all **17 declared paths** match `docs/planning/dev-02/CHANGED-FILES.json`.

The isolated sparse worktree materializes **2,839 of 9,654 tracked files** and **20,252,446 of 701,810,591 tracked bytes** from the exact DEV-02 source commit: a measured **70.59% file-count** and **97.11% tracked-byte** reduction. The post-build worktree scan was 4,728 files / 82,447,680 logical bytes, including the shared Node dependency junction; excluding that junction, the selected tracked checkout and generated build output total 26,177,611 bytes. This is below the proposed 100–150 MB target.

The sparse and full worktrees built the same 541 output paths (5,536,183 bytes), with identical SHA-256 manifests. DEV-01 preflight tests passed 10/10 on Python 3.14. The C62 gate **failed in both worktrees for the same two source-baseline defects**: one provenance hash mismatch (`src/input/InputSystem.js`, 8/9 provenance checks pass) and three undefined-method findings in `src/player/CoreFlowSystem.js`. Its dependency check and build passed. These failures are not concealed or attributed to sparse checkout.

No gameplay, CI, root instructions, source files, historical evidence, or original checkout files were changed. The original checkout remains clean at `feature/f1-flow-silt-circuit` / `d7517ee78361bed2c50dc726472b9a2aa099331a`. The DEV-02 full worktree and all protected/preserved refs remain present. The sparse worktree is an additive pilot, not a local disk cleanup: no full worktree was removed.

## Qualification and blockers

- The active C62 workflow pins Windows, Node 22, and Python 3.12. This host has Node 24.14.0 and Python 3.14.3 / 3.11; exact Node 22 + Python 3.12 execution and the workflow's `npm ci` were unavailable. Hosted-runner qualification remains blocked.
- The C62 result is `FAIL`, not pass: provenance is 8/9 and the undefined-method audit reports `this.acceptFlow()`, `this.readContactSurfaces()`, and `this.readPatch()`. The same two diagnostics were checked on the full worktree at the same commit. No source was changed to suppress them.
- `runtime-test-v7.7/` and `runtime-test-v7.8/` (16 files / 16,041 bytes total) are legacy C61 handoff material. They are not referenced by `.github/`, `scripts/`, `tools/`, or `package.json` in the scoped static search, and are omitted only from this C62/preflight sparse view. They remain in Git and are not approved for deletion.
- Optional package-script/test fixture closure beyond the selected build, C62 workflow, and DEV-01 preflight was not qualified. The 301 package scripts and their full transitive test-data dependencies must not be inferred from this pilot.
- Runtime CPU, memory, browser/device performance, and headroom were not measured. A reproducible build does not establish gameplay performance.
- The previously restored BOT1D11L archive remains only in local session storage. No durable shared archive service was selected or migrated.

## Storage, history, and overhead

The exact DEV-02 source tree has 9,654 tracked blobs / 701,810,591 bytes / 7,087 unique Git blobs. Exact blob IDs identify 890 duplicate groups (2,567 repeated paths / 54,211,432 repeated-path bytes); duplicate bytes do not erase path-specific historical provenance. The existing DEV-02 report separately records the original checkout, recovery packages, worktrees, and local archive inventory. Current local Git common storage is 221,121,342 bytes (3 packs, 203.79 MiB packed, 1.87 MiB loose); it is shared by the worktrees and is not reduced by sparse checkout. GitHub's repository-size metadata returned 209,125 KB before DEV-03A publication; that platform value is not a billing or pack-size measurement.

Local session telemetry through `2026-12-02T04:27:25Z` records 35 model calls, 4,863,539 input tokens (4,729,676 cache-read), 133,686 cache-write, and 71,122 output tokens. This is an observed session-turn aggregate, not a controlled before/after comparison. No AI-context savings or end-to-end administrative-time reduction is claimed. The build took 33.59 seconds; that is build time, not administrative time.

The prior BOT1D11L archive proof remains valid: 82 paths / 36,067,110 original bytes compressed to 7,508,160 bytes (79.18% reduction), restored and hash-verified in 4,056 ms. Archive SHA-256 is `57d1f2cd7b7f0490bd8b6a9a0e74918bd6e0db96ac12c013d8043d8a9ea42c09`; manifest SHA-256 is `6bb64edf712dc11a62d1374b939c5c6f7426443792108b6b8e26f1f2eb346da2`. This is a sample qualification only, not a shared archive or migration approval.

## Durable archive and coordination proposals

Keep a small versioned archive index keyed by bundle ID and original repository path. Each entry should retain the original path, Git blob ID, SHA-256, byte length, mode, timestamp, archive member, storage URI, and retrieval/restore instructions. Retrieve to a temporary directory, verify the whole manifest before exposing files, and preserve the original paths. The current DEV-02 restore tool and evidence remain the qualified starting point.

| Option | Capacity and cost | Access, integrity, and recovery |
|---|---|---|
| GitHub Release assets | Up to 1,000 assets/release, each under 2 GiB; no documented total-release-size or bandwidth limit. The cited documentation does not list a separate asset price; confirm repository-plan terms. | Read access follows repository access; assets are easy to retrieve. Protect the tag/release operationally and verify a separately stored SHA-256 manifest on every restore. |
| Cloudflare R2 Standard | $0.015/GB-month; $4.50/million Class A and $0.36/million Class B requests; 10 GB-month, 1M Class A, and 10M Class B monthly free tier; egress is free. The current 0.63 GB evidence class is about $0.01/month before the free tier and account-wide usage. | Shared object access is independent of Git checkout. Apply account access controls, retain immutable version/checksum metadata, and keep a second recovery copy. |
| Amazon S3 | Region/class/request/retrieval/transfer-dependent pricing; obtain an estimate for the actual account. Glacier Flexible Retrieval and Deep Archive have 90-/180-day minimum storage durations and restore/retrieval charges. | Mature access and lifecycle controls; archive tiers may delay recovery. Test retrieval into a temporary directory before adopting. |
| Git LFS | Per-file limit: 2 GB Free/Pro, 4 GB Team, 5 GB Enterprise. Included storage and download bandwidth: 10 GiB Free/Pro and 250 GiB Team/Enterprise; overages are metered or blocked according to budget. | Downloading consumes repository-owner bandwidth; clone/pull behavior depends on Git LFS and may leave pointers when quota is exhausted. Not preferred for on-demand historical bundles. |

No option is approved or provisioned.

The current `coordination/blob-current` checkout needs only five communication records: **10,371 tracked bytes**. A separate, reversible non-cone sparse materialization can select exactly `CURRENT.json`, `INBOX.json`, `OUTBOX.json`, `STATUS.json`, and `DIRECTOR-REPORT.md`. Do not change the live coordination worktree until Director approval; `git sparse-checkout disable` is the proposed expansion rollback.

## Proposed active shape and scoped allowlist

Retain root manifests/configuration; `.github/`; `src/`; `public/`; the build- and test-referenced `scripts/`; `tools/connection62/`; C62 provenance manifests and the required `BLOB_C0E2_COMPOUND_DELTA` backup; canonical Build Strategy, current-state, qualification, and DEV-01/02/03 records; and a compact archive index/restore tool. The current pilot includes all `docs/`, all `scripts/`, and all `tools/` conservatively; narrowing those further requires a separate dependency audit.

For **sparse materialization only**, the scoped pilot exercised the build/C62/preflight closure without `EVIDENCE/`, `BOT1D11L_RESULTS/`, `runtime-test-v7.7/`, and `runtime-test-v7.8/`. These are path-specific candidates for exclusion from a comparable scoped worktree only; they remain intact in Git. The tested sparse patterns also omit other root paths, but those were not individually dependency-qualified for optional scripts or all historical workflows and remain unresolved. No omitted path is on a deletion allowlist. `node_modules/`, `dist/`, and generated Python caches are regenerable only under the existing lockfile/build/test qualification; no root ignore rules are changed.

## Rollback and decision requested

Keep the candidate worktree and its exact baseline. To restore full materialization in this isolated worktree, run `git -C <DEV-03A-worktree> sparse-checkout disable`; verify the resulting status and commit. This does not change the original checkout or shared Git objects. Do not prune worktrees/refs, rewrite history, remove evidence, or merge into production.

**Decision requested:** review this bounded sparse-worktree qualification and the proposed coordination/archive options. No file removal, archive migration, production merge, or permanent materialization change is requested or authorized. IN05 remains protected; IN06 isolated-only; M01 unqualified; Wave 15 v19 gated; Wave 16 unopened. Historical HC, LS1, Connection, Bot, Wave, AR, MF, and DD identities remain preserved.

Detailed evidence: [dependency register](DEPENDENCY-REGISTER.md), [measurements](MEASUREMENTS.json), and [changed-file manifest](CHANGED-FILES.json). DEV-02 archive and storage evidence remains at `../dev-02/DIRECTOR-REPORT.md`, `../dev-02/DEPENDENCY-REGISTER.md`, and `../dev-02/ARCHIVE-RESTORATION.json`.

Official storage references: [GitHub Releases](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases), [Git LFS billing](https://docs.github.com/en/billing/concepts/product-billing/git-lfs), [Git LFS file limits](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-git-large-file-storage), [Cloudflare R2 pricing](https://developers.cloudflare.com/r2/pricing/), and [Amazon S3 pricing](https://aws.amazon.com/s3/pricing/).
