# Continuous Host 02 · The Tender and the Listening Fold

**R2 Foundation Lock · Feel pass**
[Parent build 88fa799](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/commit/88fa7993dec8dc4ae6f058d78a640a0235579fe5) · [Opening audit #2](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/issues/2)

The first playtest described a mix of inhabiting a living Host and following objectives. Test one change to that balance. Let the Host show the next action first. Preserve every route, the seed exchange, existing input bindings, independent Core placement, material custody and early-release recovery. Remove the immediate instruction and beacon at this handoff. Leave later regions and engine progression alone.

## Ownership and consequences

Codex owns the changes under this directory. The earlier Copilot audit supplied the retry concern. No new Copilot review is claimed.

- `host.js` keeps the one progression path. A real seed exchange starts the response. `nursery.js` owns the clock, current, local animals, feeding history and guidance timing. The force is parallel to the Tender–Fold axis and falls away with distance. It cannot set camera orientation. Stabilize cuts it to 8.5% of its usual strength.
- `tissue.js` and `view.js` show the moving contraction, floating matter, the responding Fold and nine swimmers. `sound.js` pans the paired replies relative to the camera. The two beats remain visible with sound off. `main.js` uses the same quiet interval for instructions, selection and prompts. Releasing a Pulse, asking for help or simply waiting can end that interval.
- The first wave travels for 1.46 seconds. The Fold answers twice, 0.49 seconds apart. The Host repeats this motion every 4.8 seconds even if the player leaves. The marker returns after seven seconds of unassisted exploration. These timings, the force and the shoal are provisional design choices. The player can act before the first reply arrives.
- The new save namespace protects 01. Saving keeps the time of the exchange and the positions and velocities of the local animals. Brief in-flight Pulse effects, player motion and inputs clear on reload. New seed cycles preserve the changed Host.
- Packaging files select version 02. Tests and this report stay separate from the runtime. No raw playthrough data is in the repository.

## Verification

Twenty simulation tests passed. The original fourteen still cover route choices, continuous travel, contact, retry, layout, material and saves. The six new cases cover timing and orientation, immediate help and early action, ten saved detours and retries, pressure and bracing, local animals and a swim from the opening through the Fold without guide input.

A simulated standard controller exercised inspection, layout changes, Near view, a canceled Pulse, the seed exchange, releasing RB during the quiet interval and pressing RB again to restore the marker. The test confirmed one actual Pulse and one delivery. An initial check expected immediate instructions and measured an empty positioning element. It now checks the rendered arrow and text both while hidden and on recall.

The first visual check found a stale instruction fading across the wave. Expired notices now clear on the same step as delivery.

The standalone Chromium replay completed with 134 events in 684 controlled frames and resumed at Aperture. It released assisted swim at delivery, checked that the instruction and arrow were absent, backed away until help returned, retried a premature Fold release, tested Silt contact and carried all three readings through the Comb. Its clock is controlled for repeatability and cannot establish hardware frame rate.

**Human review remains open.** Does the eye follow the signal before the marker returns? Is the push perceptible without taking over steering? Physical controller response, sound balance, touch comfort and sustained hardware frame rate remain unverified. Review those points first. Further propagation through the Hub depends on this exchange feeling clear.

---

# Archived evidence · Continuous Host 01

## R0 · Read-only audit

Comparison `42ebd1bfb872e37981da4af096ec0e441d8e48e1`. Parent `ba5692e74f1d89568b6150658f22d4d323a4f589`. [Copilot review](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/pull/3) identified an unproven retry after early release. No changes to the parent runtime.

- KEEP the material exchange, response timing, release latch, route freedom, 3-component Core and return consequences.
- MIGRATE the feel of the input and position handoff. In the comparison, src/main.js starts GameRuntime. Its registry steps simulation, then camera and FirstSliceTransitionCoordinator run once per presented frame. scripts/runFc04Act1Journey.mjs manually services both. The old replay is recorded engineering evidence.
- RETIRE separate crossing flags, competing Scar readiness paths and the need to simulate mounting in the new runtime. Keep the originals in the parent for comparison.
- UNKNOWN physical-controller feel, final audio calibration, later Act geometry and full chemistry parity.

## Implementation · Convergence

Prove one continuously swimmable Host with an embodied response and a reliable return. This is a first implementation of the shared foundation and a compact route through it. R1–R6 remain subject to design and player review.

Codex owns this self-contained rebuild directory. Copilot supplied the independent R0 review. All earlier source, scripts, release history, main and test thresholds are locked. No copied runtime, scene swapping, duplicate progression, debug journey shortcuts, auto-merge or new later-Act gameplay.

Structure the experience around a luminous swimming Core, a living membrane, a returning signal and three distinct currents. Preserve steering, momentum, resource and world state across every region. Prioritize the feeling of learning by touching the world.

Check state transitions, early release, timeout, drift, return, input cancellation, route permutations, six filter readings, 27 layouts, persistence and graphics startup. Verify ordinary input in a browser separately. Record untested feel and limitations. Only propose the next change after the first loop has evidence.

## Evidence · Continuous Host 01

**Milestone R1 · Runtime ownership**
The [read-only assignment](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/issues/2) informed this separate implementation. The Director authorized publishing the new source on its own branch. There is no merge or candidate promotion.

- `main.js` resolves device input, menus, one animation loop and local saves. `host.js` owns the swimmer, one visit sequence, pressure, goals, readiness and return history. `matter.js` owns one Silt specimen and contact. `anatomy.js` contains the world coordinates, materials and composition coefficients.
- `view.js`, `tissue.js`, `sound.js`, HTML and CSS observe state. The scene, perspective camera and Core persist across every boundary. Entering a new cell never creates a new game. The world stays resident for this small study.
- `test.mjs` exercises the simulation. `replay.py` drives the built HTML using keyboard input and reads visible instructions and the exported event file. It supplies a controlled frame clock. No progress writes, location overrides or test-only gameplay paths.
- New decisions for review include an optional held swim assist, a renewable seed cycle after Aperture, a compact authored region layout, and a three-pair interpretation of the six filter reads. Placement, charge cost, flow and response times are provisional. No phase unlock thresholds are assumed.

## Results

| Check | Result |
| --- | --- |
| Fresh dependency install and offline production build | Passed with Node 24, Three.js 0.179.1 and esbuild 0.25.12. Only the standalone package is needed. |
| Simulation | 14 passed. Includes 10 failed and recovered approaches, two journeys per route permutation, 27 placements, 10 occupancy patterns, 90 seconds of free swim, a new cycle and invalid-save recovery. |
| Physical Silt | Canceled charge emits no Pulse. A deliberate off-axis miss stays loose. The same grain returns, deflects off iron once, survives a second retrieval and is incorporated once. |
| Chromium with software WebGL | Keyboard replay reached Aperture in 600 driven frames. Export contained 123 events. The replay exercised early release, backing out, retry, physical Silt impact, all three returns and all filter pairs. Reload resumed at Aperture. |
| Separate synthetic standard gamepad smoke test | Inspection, root placement, Near view, menu input suppression, a single intended Pulse and the opening exchange through Tender passed. |
| Unverified | Physical controllers, touch comfort, hardware frame pacing and memory under longer sessions, actual sound balance, difficulty and visual clarity in human play. No duration or frame-rate claim from the replay. |

The movement test exposed clipping at steep membrane edges. Contact now checks the new position. The first Silt launch test exposed stale targeting while holding a grain. The active target now changes to iron. A second test attempt fired from outside physical range. The test now swims within range before asserting impact and the interface identifies a long shot. No collision threshold was increased.

**Next pass · Feel.** Keep scope on the first swim, neutral release, material re-aim and Hub return. Compare the same route with and without guidance on a physical controller. The next decision is where a player first loses their sense of direction or control.

**What changes in the Host?** Pressure sways the seed and pushes the swimmer in the Scar. The Tender opens after receiving the seed. Each reading adds a colored loop at the Hub and a travelling light on its strand. The saved Host retains those changes when the next seed is released.
