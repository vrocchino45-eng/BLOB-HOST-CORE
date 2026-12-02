# DEV-03C C62 Contract Reconciliation

## Historical invariant

The HC-031W1 contract at `public/data/build/hc031w1StabilizedAimLocalContactContract.json` identifies build `HC-031W1` / package version `0.31.54` and requires `src/input/InputSystem.js` to remain unchanged.

- Historical source reference: `8e95e3a1d67fb55686183576628760ec577b88ce`
- Required historical SHA-256: `5117dc831d6dcc5be0fd9f38fc58c6a8eb125dd6f30a34c910d6ea07e669c0f1`
- Current candidate source SHA-256: `dd4859c02f583fac51694d73019983a8bab53c4ddb5805c54ed0530da58957dc`
- C62 result: identity check passes; `historical_unchanged:src/input/InputSystem.js` fails; the other eight provenance checks pass.

The expected historical hash and contract were preserved. The candidate does not change `InputSystem.js`, C62 provenance code, or any expected hash.

## Later source and authorization trace

### `a23981a17e2fbaf5a40c3ec97a06c56d8b555c87`

This commit is titled “chore(wc01): capture admitted source baseline,” parented on the original `d7517ee78361bed2c50dc726472b9a2aa099331a` checkout. It records `InputSystem.js` as part of a 33-file working-tree overlay, with SHA-256 `178f4a90cc5a71313ff0504dfe7d6a8390e7078976855d14c290e082d2b14b9c`.

The associated WC01 records describe publication/trade release as held. `baseline.json` records publication approval as false and contains no published SHA. The commit therefore demonstrates a captured source overlay, not an authorized update to the HC-031W1 contract.

### `2f90256a1047b748bf99f7aec39b70b2ed1aeffe`

This commit, on `integration/pi02-p1`, is titled “feat(pi02): checkpoint directed Silt grain launch.” It changes `InputSystem.js` and five other files, including a directed-launch test. The changed input file hashes to `dd4859c02f583fac51694d73019983a8bab53c4ddb5805c54ed0530da58957dc`, matching the current candidate source.

This is genuine later Silt-flow source evolution. It does not update the HC-031W1 contract, and no matching PR/issue authorization establishing supersession was found. Source evolution alone does not prove that the historical build invariant was retired.

## Proposed version-aware reconciliation

1. Preserve the HC-031W1 contract as an immutable historical conformance record with its original source commit and SHA-256.
2. If the Director approves current Silt-flow qualification, create a distinct versioned contract/build identity. Record its authorized source baseline, `InputSystem.js` hash, allowed source scope, dependencies, and required regression/qualification gates.
3. Explicitly document whether and how the new contract supersedes HC-031W1 for current builds, without editing the historical record.
4. Keep C62 failing on the old invariant until the Director authorizes a version-aware contract rule and a corresponding gate implementation. Do not change expected hashes solely to obtain a pass.

**Decision required:** Director disposition of whether a new current-build contract is authorized, its identity/source baseline, and the formal relation to HC-031W1. Until then, M01 and the full baseline qualification remain unqualified.
