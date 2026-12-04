# Recovery dependency map

This map distinguishes source recoverability from environment and raw-evidence recoverability. It is a proposal and qualification record, not authorization to migrate or clean storage.

## Runtime and qualification tuple

- Runtime source: `e776bcd513e283f6f80bf2c07322e9253b4907b5`.
- Qualification tooling: `7861b09efbc3a80155317c6a7b0f63b7fa5969a5`.
- Candidate evidence: `docs/dev-04a-candidate` at `eb65d4db043859433cd269d35cd83a06de787625`.
- Contract: `CURRENT-SILT-FLOW-DEV03C-v1`, expected contract build identity `HC-SILT-DEV03C`.
- Original checkout and historical refs remain unchanged. Current source metadata still identifies `HC-031W1`; `index.html` identifies `HC-028A`. The new browser smoke is reachability evidence only and does not qualify this identity tuple.

## Build and test dependencies

| Dependency | Verified local owner | Evidence / condition | Recovery classification |
|---|---|---|---|
| Node.js | Qualified DEV03C toolchain | `22.23.5` | KEEP |
| npm | Qualified DEV03C toolchain | `10.9.9` | KEEP |
| Python | DEV04A Playwright virtual environment | `3.12.10` | KEEP |
| Playwright | Python environment | `1.65.3` | KEEP |
| Vite | Shared `node_modules` target | `7.1.0` | KEEP; regenerate only from verified dependency provenance |
| Three.js | Shared `node_modules` target | `0.179.1` | KEEP; regenerate only from verified dependency provenance |
| `package-lock.json` | Candidate source | Raw SHA-256 `140ebe81458d2f8c0f3bc4e369967d08fc02225682a47786a6c476849a0e79d6`; LF-normalized/Git-content SHA-256 `8008e989cf4e562d66bff81ce9e8465ae4e5f824ecaa910fc8dc9eac4b6eba65`; Git blob `f90cb4467940e26a50e2636bd4d2ffddbce027a3` | KEEP |
| Browser | Installed Microsoft Edge (`msedge` channel) | Local headless smoke succeeded with a 200 response and one 1280x720 canvas; no gameplay input sent | KEEP |

The verified dependency tree is shared from the DEV03D candidate through directory junctions in DEV04A worktrees. It occupies 1,347 files / 56,270,510 logical bytes / 58,844,312 allocated bytes at its owner. The junctions are excluded from worktree totals to avoid double counting.

A prior clean dependency install could not reach the configured private registry. Therefore Git source plus lockfile alone is not demonstrated to recover the exact dependency tree from a clean machine. Do not replace the verified tree or alter the lockfile as a storage optimization.

## Local caches and evidence

- npm cache and Playwright browser cache are shared across projects, not exclusively owned by BLOB-HOST-CORE.
- C2 JSON receipts and SA1 indexed evidence have local/published manifest correspondence as recorded in `EVIDENCE-RETENTION-REGISTER.json`.
- C2 PNG screenshots and the DEV02-BOT1D11L ZIP/sidecar remain local-only. Their local existence and hashes do not imply GitHub recoverability.
- E: snapshots include dirty recovery/integration worktrees. The recursive E: size inventory did not complete; do not select a cleanup target from names or dates.

## Reproducible recovery sequence

1. Retrieve the exact candidate/source/tooling refs and verify commit IDs and protected historical refs.
2. Verify the raw, normalized, and Git-content lockfile hashes above without rewriting the lockfile.
3. Reuse a dependency tree only if Node/npm versions, platform, lockfile, and installed package versions match the qualified record. Otherwise a clean install must be separately authorized and its registry/dependency failures reported.
4. Validate the scoped contract and required preflight/regression gates; build full and sparse worktrees from the same commit and compare path, size, and per-file hashes.
5. Restore raw evidence only from a named archive and exact sidecar into an empty scratch location. Verify path safety and every raw hash before use.
6. Preserve historical paths and provenance in a shared index. No item becomes eligible for deletion until restoration and regression qualification pass and the Director approves.

No independent archive/release copy with demonstrated immutability was found. All observed GitHub releases are mutable. Source refs remain the recovery authority for committed history; mutable release assets and local-only screenshots are not a substitute.
