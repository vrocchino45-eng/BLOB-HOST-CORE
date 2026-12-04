# Local-only and dirty-state register

Read-only snapshot for DEV-04A Continuation 3A. Preserve every item below. No stash, ref, index, checkout, or source file was changed during this audit.

## Protected original checkout and stashes

- Original checkout remains at `d7517ee78361bed2c50dc726472b9a2aa099331a`, branch `feature/f1-flow-silt-circuit`, clean at inspection.
- Two stash entries remain present:
  - `130bde162d0134d6f15a943368b914c9bbbf4b5c` — HC031I host/contact ecology.
  - `eb32296adcef0035a406011b3bd680902eec80e7` — HC032A surface-wake/contact ecology.
- Do not apply, drop, export, or rewrite either stash without approval.

## Unpublished local commit

- `9721c416383e5b8cecbf82f29f74332ca68028e8` (`Wave 1 Verb Interaction`) is on local branch `feature/w1-verb-interaction` and is not contained by a remote-tracking ref in the current local ref snapshot.
- Classification: **KEEP / UNRESOLVED**. It is critical unpublished work; do not push, amend, rebase, reset, or discard it.
- Commit `a1d676d` is remote-reachable, but local branch `BLOB-BOT0` is ahead of its configured tracking ref. Branch-tip reachability is not implied by commit reachability.

## Dirty registered sparse worktree

`BLOB-HOST-CORE-DEV03D-SPARSE-QUALIFICATION` remains detached at the authorized runtime commit. Its only untracked, non-ignored path is:

- `docs/planning/dev-01/tools/__pycache__/workflow_preflight.cpython-312.pyc`
- 13,263 bytes; SHA-256 `715db64115cf9ef4eee2a29c6bcc00268d4be29121416ca57c71b62592e32942`

Classification: **REGENERATE**, but preserve it during this audit. No cleanup was run.

## Dirty E: recovery and integration snapshots

- `E:\BLOB-GIT01\recovery-replay` is detached at `d7517ee78361bed2c50dc726472b9a2aa099331a`. `git diff --stat` reports 19 content-diff files (1,117 insertions / 183 deletions), including runtime/gameplay changes. `git status --porcelain=v2` reports 5,981 `.M` worktree entries while the content diff is limited to 19 files; the status/index discrepancy is unresolved. Preserve the checkout and its index. Do not use it as a clean recovery source.
- `E:\BLOB-PI02-I1\repository` is at `8a15b59530733fdccc61118b4d8f14174f49566a` with five tracked gameplay source files modified: `SiltTrajectoryMemory.js`, `InputSystem.js`, `CoreRadialPerformanceSystem.js`, `SiltPressureRouteSystem.js`, and `TargetingSystem.js`. Preserve without cherry-picking or cleanup.
- The clean `evidence/director-reviews` snapshot at `84fa88d75285652f0b90378ac61dc0ee77905b4a`, detached `fresh-remote` snapshot at `2ced7acdb5a3f6a30629c0a824e97890abcc52b8`, and clean AR05 registration checkout at `c24775933dc104d3e8fc6eb13945ad9c3c5f09e8` remain local snapshots, not substitutes for verified remote refs.
- Bare comparison repositories exist at `E:\BLOB-GIT01\comparison.git` and `E:\BLOB-PI01-A1\remote-verification.git`; their contents were not pruned or rewritten.

## Evidence held only in session/local storage

- The 7,508,160-byte BOT1D11L ZIP and 39,283-byte sidecar are retained in the session files area. Their hashes and 82 entry manifests were checked; the ZIP is not a published GitHub release asset.
- The 46 C2 browser screenshots (9,115,995 bytes) are local-only; the published C2 manifest indexes the 56 JSON receipts, not these PNG files. Do not claim the PNG bytes are recoverable from GitHub.
- The full recursive E: scan did not complete. All E: historical folders remain **KEEP / UNRESOLVED** until provenance, hashes, and restoration are qualified.

No item in this register is approved for deletion, movement, archive migration, or publication.
