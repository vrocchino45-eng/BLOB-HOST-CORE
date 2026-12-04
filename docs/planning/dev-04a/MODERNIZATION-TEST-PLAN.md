# DEV-04A modernization test plan

Status: proposals only. No upgrade experiment was run and no active environment was changed.

## Baseline to preserve

- Candidate branch `docs/dev-04a-candidate`, pre-audit commit `785b185a563baf21f4333b617dfd06603e2dd4ea`.
- Runtime source `e776bcd513e283f6f80bf2c07322e9253b4907b5`; qualification tools `7861b09efbc3a80155317c6a7b0f63b7fa5969a5`; contract `CURRENT-SILT-FLOW-DEV03C-v1`.
- Qualified Node 22.23.5 / npm 10.9.9 / Python 3.12.10; exact current lockfile hashes in `TOOLCHAIN-INVENTORY.json`.
- Current source, manifests, shared dependency tree, browser cache, original checkout, refs, stashes, historical contracts and raw evidence remain untouched.

## Isolated experiment matrix

| ID | Single change under test | Minimum checks before review |
|---|---|---|
| MZ01 | Vite `7.1.0` → `7.3.8`, regenerated lock in an isolated candidate | Verify the full dependency diff/advisories, Node engine, current contract, full+sparse builds, output inventory, loopback dev/preview, browser startup, existing mandatory regressions and BOT1 tests. |
| MZ02 | Vite 7 baseline → Vite `8.4.1` Rolldown major | Repeat MZ01 checks; explain chunk/assets/dynamic-import/source-map differences and plugin behavior. Do not combine Three.js or Node changes. |
| MZ03 | Node/npm toolchain pair | Test Node `24.23.0` with an npm version whose engine range is satisfied; npm `12.2.3` requires Node `^22.22.2 || ^24.15.0 || >=26.0.0`. Retain the current qualified pair as rollback. |
| MZ04 | Three.js `0.179.1` → `0.187.0` | Follow the official incremental migration guide; test WebGL renderer, geometry/material/light/transparency, camera/raycast, textures/disposal, repeated transitions, image diffs and resource/frame telemetry. No gameplay or WebGPU change. |
| MZ05 | Python/pip/Playwright | New isolated Python environment using Python 3.12.16/pip 26.3 and a separately verified Playwright release; first resolve its Windows 11+ documented host requirement versus this Windows 10 machine. Test existing harness only after path and dependency identity are proven. |
| MZ06 | Dedicated VS Code profile/extension selection | Create no global changes; compare extension-host/resource snapshot and same bounded development task with token instrumentation if available. Preserve the existing profile and extensions. |
| MZ07 | Combined qualified environment | Only after MZ01–MZ06 pass individually; combine pinned candidates one at a time, retaining rollback artifacts and running the full required regression set after each combination. |

## Measurement protocol

For each approved experiment, record source/runtime/tooling commits, exact platform and executable paths, candidate lock hashes, cache state, run IDs and start/end timestamps. Capture at least three cold and three warm builds when the test can control those states; compare full and sparse outputs; record wall time, process CPU/RSS, output files/bytes, server readiness, browser startup, bot duration, GPU usage, frame callback distribution and relevant runtime state. Report medians and ranges; label uncontrolled measurements as observations.

Runtime interaction qualification is separate from build testing. Require the current contract identity and a usable Silt entry/target prerequisite before directed gameplay claims. A page load, attempted input, or subsystem test is not a completed player-loop result. Human visual/feel testing requires separate Director authorization.

## Regression and rollback gates

- Existing startup, surface state, movement/attachment, camera, hub/region transitions, keyboard/controller input, Pulse/Absorb/Stabilize, Core work, audio, Silt flow, BOT1, D11O, release fixture and state-aware policy tests remain mandatory as applicable.
- Preserve historical C62 / HC-031W1 failures and the optional controller-pulse dependency blocker; do not rewrite validators or contracts.
- Do not alter production gameplay, CI, protected refs, root instructions, original checkout, stashes, archive state, or user-wide configuration.
- Keep each experiment in a new branch/worktree and cache namespace. Revert only its disposable candidate if explicitly approved; never amend or rewrite the protected baseline.
- If an advisory, build identity, mandatory regression, browser requirement, or rollback artifact is unresolved, stop that experiment and return its evidence to the Director.
