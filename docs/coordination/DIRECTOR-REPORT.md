# DEV-03C — Coordination Checkpoint

- **Source baseline:** `690f7e059a82bb8cd5a5c00cd24bc3d6921982d1`
- **Candidate:** [`docs/dev-03c-candidate`](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/tree/docs/dev-03c-candidate) at [`e776bcd513e283f6f80bf2c07322e9253b4907b5`](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/commit/e776bcd513e283f6f80bf2c07322e9253b4907b5)
- **Code checkpoint:** `471e972a7eb41807dd079180669aa16f7aea6bff`
- **Status:** Published; pending Director review.

Node `v22.23.5` / npm `10.9.9` and Python `3.12.10` were qualified side-by-side. Clean `npm ci` preserved the lockfile hash. DEV-01 preflight passed 10/10 in both worktrees; full and sparse builds matched all 541 output paths, sizes, and hashes; the focused undefined-method tests passed 8/8 in both worktrees.

C62 remains **FAIL** in both worktrees only because the current `InputSystem.js` violates the unchanged-file hash in the historical HC-031W1 contract. That historical contract and all gate expectations remain unchanged. The candidate proposes separate version-aware Silt-flow qualification only if authorized by the Director.

The sparse worktree materialized 2,852 / 9,667 tracked files (70.498% fewer) and 21,211,584 / 713,529,336 bytes (97.027% fewer), excluding dependencies, build output, and Git storage. Build output was 5,536,183 bytes per worktree. These are local Windows materialization measurements, not Git storage measurements.

The BOT1D11L archive remains checksum-identical and unuploaded. Release immutability, billing/retention, and write permissions remain unverified. Optional dependency closure and runtime resource headroom remain unresolved.

No original file deletion, archive migration, gameplay, CI, production merge, protected-ref change, or history rewrite occurred. The original checkout remains at `d7517ee78361bed2c50dc726472b9a2aa099331a`, with both prior stashes preserved. IN05 remains protected; IN06 isolated-only; M01 unqualified; Wave 15 v19 gated; Wave 16 unopened. Historical HC, LS1, Connection, Bot, Wave, AR, MF, and DD identities remain preserved.

The complete report and evidence paths are in `CURRENT.json` and `OUTBOX.json`.
