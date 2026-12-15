# BLOB · HOST CORE | Continuous Host 02

**Act I · Interior Awakening**
Swim inside the Wounded Nursery Host. Learn how the tissue answers, choose which parts of the Host to read, and carry the readings home.

## Play

Extract the ZIP. Open **BLOB_HOST_CORE_02.html** in a desktop browser with WebGL 2 enabled. Everything needed for play is embedded. No server, sign-in, install or internet connection is required. The game starts in the water. A key press or click activates browser audio. Use Esc for controls.

The first gold marker identifies the seed. **Tap X**, then hold **G** to swim toward it. **Hold Q** until the seed is clean, then **hold V** to take it in. Keep swimming toward the Tender. At the Listening Fold, hold Q through the answer and let go when prompted. If you release early, stay close and try again.

**Try the new exchange.** Let go of assisted swim when the Tender receives the seed. Watch the contraction pass through the tissue, then look and listen for two replies. Swim away and back, or Pulse when you're in range. There is no timing requirement. Hold Stabilize near the small swimmers to let them gather. A Pulse scatters them.

The next prompt and gold marker stay out of the way for up to seven seconds here. Press R or R3 for a bearing or use G or RB to follow. These commands bring guidance back immediately. If you keep holding assisted swim across delivery, the swim continues and the prompt returns as the wave reaches the Fold. No new button or objective is required.

The gold path is guidance. Steer yourself with WASD and drag to turn, or hold G for assisted swimming. The Core still has momentum. Let go of G at the Hub. Pick a route with U or simply swim down a strand. Return each reading to the Hub, then follow the signal to the Comb. Pass through its six filters in three pairs, touch the membrane and reach Aperture Fields. There you can explore or swim back to the Hub and deliberately release another seed. The new cycle starts from your current position with your Core layout and the changed Host. Its three readings must be earned again.

## Controls

| Action | Keyboard and mouse | Standard gamepad |
| --- | --- | --- |
| Swim, reverse, strafe | W S A D | Left stick |
| Turn and pitch | Drag or use arrows | Right stick |
| Rise or dive | C or Z | Pitch and swim forward |
| Boost, face marker | Shift, R | L3, R3 |
| Assisted swim | Hold G | Hold RB |
| Pulse | X or Space, hold to charge and release | X |
| Absorb, Stabilize | V, Q | RT, LT |
| Touch when offered, cancel charge | E, B | A, B |
| Cycle unreturned routes | U | LB |
| Camera | N | D-pad left then A |
| Inspect, Core Work | Y, F | Y, then D-pad down |
| Host, Core Work, relationships | Use the on-screen goal and F | D-pad up, down, right |
| Pause or resume | Esc | Start |
| Sound, export session JSON | M, Shift + T | On-screen sound button, keyboard for export |

**Silt.** After the pulse reveals the porous grain, approach the gold matter ahead of the iron. Hold Absorb for a direct reading. For physical handling, hold Stabilize and tap E or A to grip. Swim with it, repeat the grip command to drop, or aim and release a charged Pulse to launch. Face the iron with R or R3. With a grain in hand, hold G or RB and look to aim independently. A short launch travels less far. B cancels a charge. Only a physical collision makes the iron answer. Follow the loose grain to pick it up again.

**Vascular and Grave.** Pulse each living Vascular knot to carry the signal onward. In Grave, reveal the trace and hold Stabilize and Absorb together to preserve it.

**Core Work.** Choose a root and select a layer. With a controller, select a root using left or right, pick it up with A, shift inward or outward using LT or RT, and place it with A. B cancels a pending placement or closes the menu. Deeper layouts favor endurance. Outer layouts favor speed. All 27 assignments can be tried from the beginning.

**Touch controls are experimental.** Drag the left side to swim and the right side to look. Hold Swim to follow and use the verb buttons. Landscape with a keyboard or controller is the main playtest target.

## Save and replay

Version 02 starts a separate swim and leaves version 01 saves alone. Progress saves in this browser when storage is available. Reopen the same HTML file in the same browser. Moving or renaming a local HTML file may change access to its save. Momentum, temporary inputs and incomplete holds clear on reload. The pause menu offers a two-step New swim reset. Shift + T downloads a local JSON file with the latest session events, movement samples and current state. Nothing is uploaded.

## Run the source

The source is self-contained inside this directory on [the rebuild branch](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/tree/rebuild/continuous-host-02/rebuild). Use Node 22.12+ or Node 24. Run the commands from this folder, which is named `rebuild` on GitHub and in the ZIP. The older project at the repository root remains available for comparison.

```sh
npm ci
npm test
npm run build
npm run dev
```

The offline build is `dist/BLOB_HOST_CORE_02.html`. The development server displays a local URL. For the optional keyboard replay, install Python Playwright and Chromium in a separate test environment. Run `python replay.py` after the build. Set `BLOB_CHROMIUM` if using an existing Chromium executable. Set `BLOB_FRAMES` to an existing directory for optional snapshots.

## Scope and next review

This is the second playable pass through a compact version of Act I. The three roots are active. Six and twelve engine phases, the complete world chemistry, later Acts and the Mirror remain design targets. The six Comb filters are paired interactions, separate from engine phases. The audio is a new provisional mix. It has not been matched by ear against HC027D1.

For a short playtest, let the Tender bloom and see whether the response draws your eye to the Fold before the marker returns. Compare one swim without help to one using follow. Check the volume and sense of direction on your usual controller and speakers. See [PASS.md](PASS.md) for evidence and boundaries.
