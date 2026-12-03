# DEV-03D Development Re-entry Assessment

## Status

| Area | Result | Boundary |
|---|---|---|
| Node/npm and Python | Qualified: Node `v22.23.5`, npm `10.9.9`, Python `3.12.10` | Side-by-side DEV-03C toolchain; no system defaults changed |
| Lockfile install | PASS: clean `npm ci`, 15 packages; lock SHA-256 unchanged at `140ebe81458d2f8c0f3bc4e369967d08fc02225682a47786a6c476849a0e79d6` | Registry configuration was read-only; no explicit proxy or global/user config edit was used |
| DEV-01 preflight | PASS: 10/10 in full and sparse worktrees | Python 3.12.10 |
| Current Silt-flow contract | PASS: explicit identity, source ancestry, 17 pinned files, and historical record checks | Static provenance only; not a complete system or production qualification |
| Contract-selection tests | PASS: 9/9 | Includes unknown/missing/duplicate selection, identity mismatch, modified records, and changed runtime dependencies |
| Callback audit | PASS: 18/18 fixtures and full source scan | Conditional DEV-03C acceptance now has adversarial coverage; Director review remains pending |
| Directed Silt launch | PASS: 11/11 | Keyboard/gamepad, stale or invalid aim, interruptions, mount changes, duplicate prevention, reserve, and catch-up |
| Silt-flow/input regression | PASS: 22/22 | Existing `testF1SiltFlow.mjs` |
| Full/sparse production build | PASS: 541 files / 5,536,183 bytes in both; path/hash manifests identical | Built from exact e776b source; tooling and planning files do not alter production inputs |
| Historical C62 | FAIL, expected and preserved: 8/9 provenance checks; only the historical InputSystem hash fails | Old gate, contract, manifests, and expected hash unchanged; dependency and build probes pass |
| Historical HC-031W1 validator | FAIL: `GatheringGroundAliveSystem.updateReactiveEncounters` method hash drift | Not superseded by current Silt-flow contract |
| Historical HC-031W1 smoke | PASS | Behavioral smoke only; does not establish historical provenance |
| Controller-pulse validator entrypoint | BLOCKED: missing `src/morph/SignalChorusArrivalSystem.js` import | Existing optional dependency defect; not repaired. Focused Silt/input regressions passed separately |
| Human/bot playtest | NOT RUN | Required before integration; no gameplay or production change was authorized |

Build evidence is in [`evidence/`](./evidence/), with exact file-by-file SHA-256 manifests. Build durations differed and are not treated as a controlled performance comparison. The Vite >500 kB chunk advisory was emitted in both runs and did not fail either build.

## Proposed development baseline and ownership

- **Source baseline:** `e776bcd513e283f6f80bf2c07322e9253b4907b5`. The DEV-03D candidate branch is qualification/documentation only and is not a production integration baseline.
- **Input producer:** `InputSystem` emits the charge record and invalidates it for stale grip, interruption, release, or changed context.
- **Aim producer:** `TargetingSystem` owns target/aim samples.
- **Authoritative launch owner:** `SiltPressureRouteSystem` validates held identity, generation, charge sequence, aim freshness, and route eligibility before release.
- **Trajectory owner:** `SiltTrajectoryMemory` records the resulting hold/release path.
- **Flow/runtime owners:** `CoreFlowSystem`, `CoreRadialPerformanceSystem`, `RegionalTerritoryExpansion`, and `GameRuntime` provide flow, contact, and registration boundaries.

## Remaining blockers

1. Director acceptance of the versioned contract and the hardened callback audit.
2. Historical HC-031W1/C62 remains unqualified against current source. The current contract supersedes only one historical file-hash invariant for its narrowly pinned Silt-flow scope; it does not waive the separate historical method drift or other HC invariants.
3. Before any integration, complete a human and bot regression pass for keyboard/gamepad launch, held identity/generation, stale aim/charge, interruption and remount, exactly-once launch, reserve behavior, and ordinary non-Silt input.
4. The broader package-script map remains deferred: 301 scripts were previously mapped; optional historical closures, missing entrypoints, and unresolved ownership are not repaired or pruned.
5. Controller-pulse validator ownership is unresolved because its imported source file is absent. Do not mask the missing dependency or infer a pass from other tests.

## Recommended next assignment

If the Director accepts DEV-03D, first authorize a bounded **Silt-flow integration rehearsal** on the exact e776 baseline: bot-driven and human keyboard/gamepad cases, with receipts for the scenarios above and no gameplay edits. Do not start a feature change until that rehearsal and the historical-contract disposition are reviewed. No follow-on assignment was started here.

IN05 remains protected; IN06 remains isolated-only; M01 remains unqualified; Wave 15 v19 remains gated; Wave 16 remains unopened.
