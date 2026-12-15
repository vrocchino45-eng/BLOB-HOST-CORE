# BLOB: HOST CORE · Rebuild R0

**Purpose.** Establish which parts of the existing first playable minute can be carried into the rebuild. This branch supplies team instructions and an audit request. No gameplay changes are in scope.

## Working repositories

| Repository | Role |
| --- | --- |
| [BLOB-HOST-CORE](https://github.com/vrocchino45-eng/BLOB-HOST-CORE) | Runtime, tests, task issues, isolated branches, pull requests and integration evidence. |
| [BLOB-DESIGN-KNOWLEDGE](https://github.com/vrocchino45-eng/BLOB-DESIGN-KNOWLEDGE/tree/28206dab4de4289edb71c614cabc958996ec417f) | Source history, design decisions and alternatives. Cite the relevant revision and distinguish proposals from accepted decisions. |
| [BLOB-DEVELOPMENT-ARCHIVE](https://github.com/vrocchino45-eng/BLOB-DEVELOPMENT-ARCHIVE/tree/edaa18ab8bede56d910475ba74c549c5667cba09) | Evidence and recovery index. Reference by revision and checksum. Keep prior checkpoints intact. |

Read the [coordination record](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/coordination/blob-current/docs/coordination/CURRENT.json) together with its related records. At [the setup snapshot](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/a7c4c05ca6dd19a6c0b3fb9d2c2f3dd4a48a90ca/docs/coordination/CURRENT.json) the field `functionalConvergence04FinalIntegration` identifies [FC04-I3-F](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/tree/42ebd1bfb872e37981da4af096ec0e441d8e48e1). The older top-level checkpoint and main point elsewhere. Reconcile any later movement before changing the base.

## Parallel work

| Owner | R0 work | Return |
| --- | --- | --- |
| Director | Creative priorities, physical controller, camera feel, clarity and sound | Human observations and decisions about the candidate |
| Codex | Verify startup, shared ownership, build and regression evidence | Pin the comparison, reconcile both audits and propose one isolated pass |
| Copilot | [Independently trace the ordinary opening and a retry](COPILOT-R0.md) | A source-backed issue response or task summary, with no file edits |

Codex checks the evidence against the exact source before accepting findings. A task description, assignment, running job and completed review are different states. Record a link for any reported assignment or result.

## Source checks

At `42ebd1bfb872e37981da4af096ec0e441d8e48e1`, start at `index.html` → `src/main.js` → `src/core/GameRuntime.js`. The build label inside main.js is HC-031W1. Use the commit to identify the code. The system registry handles bounded simulation steps. Camera, transition coordination and rendering run separately. A test that steps only the registry can miss a real handoff.

Use the [candidate report](../planning/fc04-i3-f/DIRECTOR-REPORT.md), [recorded journey](../planning/fc04-i3-f/JOURNEY.json) and [controller sheet](../planning/fc04-i3-f/PLAYTEST.md) as historical evidence. The reported path was Surface Wake → Scar / Guide Threshold → Hub → Silt → Hub → Vascular → Hub → Grave → Hub → Comb → Aperture. Mirror was a separate development visit. Human acceptance was pending at that snapshot.

In a disposable checkout with dependencies from the existing lockfile, Codex runs these focused checks. The final command expects a fresh output path.

```sh
node scripts/checkC63HubRouteAccess.mjs
node --test scripts/testFc04PresentationConvergence.mjs scripts/testFc04SharedActs.mjs
node node_modules/vite/bin/vite.js build --outDir ../blob-r0-check
```

Preserve root-level runtime adapters in sparse checkouts. If a dependency mirror is unavailable, use an isolated install with the same package versions and integrity checks. Keep tracked dependency files intact. Report any environment workaround.

## After R0

For every authorized change, link an issue to its base commit. Include mode, purpose, file owners, locked systems, removal targets, visual and feel goals, acceptance tests and regressions. Use separate branches for disjoint work. Keep shared-file changes with one named integrator. Compare the resulting diff and rerun the relevant checks before a combined browser replay. Record any unresolved findings and submit the smallest reviewable change. A merge or production release needs separate direction.

Preserve HC, LS1, Connection, Wave, DD, AR and FC history. Keep raw recordings, personal telemetry, credentials and private archives out of the repository. Human recording sessions are capped at 25 minutes.
