# DEV-03D Contract Reconciliation

## Authority and source history

The authorized current source is `e776bcd513e283f6f80bf2c07322e9253b4907b5`, descended from the directed Silt launch checkpoint `2f90256a1047b748bf99f7aec39b70b2ed1aeffe`. The historical HC-031W1 input source is `8e95e3a1d67fb55686183576628760ec577b88ce`.

Commit `a23981a17e2fbaf5a40c3ec97a06c56d8b555c87` (`chore(wc01): capture admitted source baseline`) is an ancestor of the authorized source. It records an overlay with `src/input/InputSystem.js` SHA-256 `178f4a90cc5a71313ff0504dfe7d6a8390e7078976855d14c290e082d2b14b9c`. Its parent is the preserved original checkout `d7517ee78361bed2c50dc726472b9a2aa099331a`. The associated WC01 record identifies a captured, held overlay, not a published replacement for HC-031W1. Ancestry is provenance, not retroactive approval.

Commit `2f90256a1047b748bf99f7aec39b70b2ed1aeffe` (`feat(pi02): checkpoint directed Silt grain launch`, parent `8a15b59530733fdccc61118b4d8f14174f49566a`) changed exactly:

- `scripts/testPI02DirectedSiltLaunch.mjs`
- `src/contact/SiltTrajectoryMemory.js`
- `src/input/InputSystem.js`
- `src/player/CoreRadialPerformanceSystem.js`
- `src/routes/SiltPressureRouteSystem.js`
- `src/targeting/TargetingSystem.js`

It adds directed-launch input and the corresponding targeting, route, trajectory, and regression-test owners. The current DEV-03C snapshot descends from it. The change explains the later source evolution, but neither this commit nor its ancestry updates or retires the HC-031W1 contract.

## Historical record

The HC-031W1 record at `public/data/build/hc031w1StabilizedAimLocalContactContract.json` remains unchanged. Its Git-content SHA-256 is `22f489f8ce575dee84303238e3f225c19a58f186def3d2811e2f8f913122248b`; its historical `src/input/InputSystem.js` SHA-256 is `5117dc831d6dcc5be0fd9f38fc58c6a8eb125dd6f30a34c910d6ea07e669c0f1`.

At the authorized current source, `src/input/InputSystem.js` has SHA-256 `dd4859c02f583fac51694d73019983a8bab53c4ddb5805c54ed0530da58957dc`. The unchanged C62 gate reports 8/9 provenance checks passing, with only `historical_unchanged:src/input/InputSystem.js` failing. The existing `npm run validate:hc031w1` also reports a separate locked-method drift at `GatheringGroundAliveSystem.updateReactiveEncounters`; that invariant is not superseded by this current Silt-flow contract.

## Scoped current contract

[`CURRENT-SILT-FLOW-QUALIFICATION-CONTRACT.json`](./CURRENT-SILT-FLOW-QUALIFICATION-CONTRACT.json) defines `CURRENT-SILT-FLOW-DEV03C-v1` / `HC-SILT-DEV03C`, pinned to the exact DEV-03C source and a normalized source/dependency manifest. It records ownership of the input producer, targeting aim, route acceptance, trajectory memory, runtime registration, flow consumers, the route fixture, test files, and lockfile.

Only the HC-031W1 unchanged-file requirement for `src/input/InputSystem.js` is superseded for this isolated current-build qualification. The other four runtime files changed by the 2f checkpoint are pinned as current Silt-flow dependencies; that does not retire any historical invariants. The directed-launch test is retained as mandatory regression evidence. Historical method hashes, remaining file invariants, the old contract identity, and C62 execution semantics remain intact.

The new validator requires explicit `--contract`, `--build-id`, and `--source-commit` selections. It rejects substitutions, mismatched source/build identities, modified records, incorrect normalized source hashes, and a candidate HEAD that does not descend from the pinned source. It has no fallback to HC-031W1. The historical validator is not edited, called as a fallback, or reinterpreted as a current-build validator.

This contract and its passing focused checks are not production adoption, a gameplay approval, or a full baseline qualification. Any source change beyond the pinned DEV-03C snapshot requires a separately authorized contract update and new qualification.
