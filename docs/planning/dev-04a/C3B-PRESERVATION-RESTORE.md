# DEV-04A Continuation 3B preservation and reachability record

Read-only reconciliation and local preservation result, captured 2026-12-04. This is not authorization to publish local-only source, clean storage, or change runtime code.

## Exact worktree baseline

- Candidate `docs/dev-04a-candidate`: `785b185a563baf21f4333b617dfd06603e2dd4ea`; one untracked generated E: inventory progress file at initial inspection.
- Coordination `coordination/blob-current`: `74f7a78b85a08c2585478a7b3a2e7057fd1cb735`; clean at initial inspection.
- Original checkout: `feature/f1-flow-silt-circuit` at `d7517ee78361bed2c50dc726472b9a2aa099331a`; source, refs, and both prior stashes were preserved.
- No protected refs, original checkout, source/gameplay, package manifest, lockfile, CI, global settings, or dependency tree was modified.

## Recovered local-only critical objects

Fresh remote checks did not find the following exact objects among advertised heads/tags; their commit API lookups returned HTTP 422. They were not pushed or applied:

| Preserved object | Parent(s) | Snapshot |
|---|---|---|
| Wave 1 commit `9721c416383e5b8cecbf82f29f74332ca68028e8` | `c9e9370d8f8d96e462547e80faf218d412d4a9fa` | 5 changed paths |
| HC031K stash commit `130bde162d0134d6f15a943368b914c9bbbf4b5c` | `aa83e2fddd654138a2fa08006b0a854f551c57f5` plus index parent `835efde7a59bf4a563f21748ff47bbd202d16ca1` | 12 changed paths |
| HC031I stash commit `eb32296adcef0035a406011b3bd680902eec80e7` | `0bf8ec000d5a8ce0b322713a0dca08f52de25050` plus index parent `d078f6844a58a7664e9c3f748df5cb332365d791` | 16 changed paths |

The local source comparison found:

- `E:\BLOB-GIT01\recovery-replay` is at ancestor `d7517ee...`; its content diff has 19 paths. Ten match authorized runtime `e776bcd...` exactly; nine are substantive differences superseded by that runtime. No newline-only mismatches were found. Four exact-match worktree files use CRLF. Its reported 5,981-entry porcelain-status discrepancy remains unresolved; preserve its index and do not treat it as a clean source.
- PI02 commit `8a15b59530733fdccc61118b4d8f14174f49566a` has five modified source files identical to the authorized runtime snapshot: `SiltTrajectoryMemory.js`, `InputSystem.js`, `CoreRadialPerformanceSystem.js`, `SiltPressureRouteSystem.js`, and `TargetingSystem.js`. Its untracked `scripts/testPI02DirectedSiltLaunch.mjs` matches the authorized runtime blob. This snapshot adds no demonstrated missing current behavior.
- Historical refs/stashes and gameplay changes remain unmodified. No production source was edited.

## Local preservation bundle and restoration proof

- Bundle: `E:\BLOB-DEV04A-C3-PRESERVATION-20261204\WAVE1-AND-STASHES.bundle`
- Size: 171,361,305 bytes
- SHA-256: `2D95319C9384B9B99EF0B1E63125A72401E2FBF82250A95E7CAEF9E4ADC1C0F6`
- Included refs: `refs/preserve/wave1-verb-interaction`, `refs/preserve/stash-hc031k`, `refs/preserve/stash-hc031i`, pointing to the three exact commit IDs above.
- Restored to the independent scratch repository `E:\BLOB-DEV04A-C3-RESTORE-VERIFY-20261204`. All three commit identities and 33 changed-path contents were checked against Git object IDs and raw SHA-256 values.
- The bundle and scratch restore are local-only. The scratch repository still contains its `restored/` extraction directory. Do not delete or relocate either path in this audit.
- A temporary shared bare bundle-builder clone remains under the session files directory; it is a helper, not part of the portable bundle.

## E: inventory and archive recovery boundary

- The registered inventory has 68 paths; 27 completed and 41 timed out under the bounded per-directory scan. No folder-level size/hash conclusion or cleanup candidate follows from this partial scan.
- Two different BOT1D11L ZIPs were found: a 7,508,160-byte local archive with the previously recorded sidecar, and a 7,702,107-byte project-root archive with 82 entries but no adjacent sidecar. They have not been assumed identical; no scratch restore was performed.
- Forty-six earlier browser screenshots and other local-only raw evidence remain retained. Do not infer publication or recovery from a file name or JSON receipt.

## Bounded runtime attempt

The isolated Vite page was served from the e776-derived candidate and observed in the integrated browser. A real Space input from the surface did not reveal an eligible Silt candidate, held grain, completed Silt state, or Silt cause. No directed launch was attempted. The page labels remained `HC-028A` (document title) and `HC-031W1` (runtime telemetry) while the external contract expects `HC-SILT-DEV03C`; no relabeling or contract change was made. Telemetry session `63f4acb6-febb-4962-925d-4de8bbe60238` recorded 45 events and 231 movement samples. This is a surface reachability/input observation only.

## Disposition

Preserve all items. No deletion, cleanup, ref rewriting, force-push, archive migration, production merge, human rehearsal, DEV-04B, or gameplay remediation was performed. The incomplete E: scan, differing archive pair, unresolved local status discrepancy, missing Silt entry/target prerequisite, and browser identity mismatch remain open for Director review.
