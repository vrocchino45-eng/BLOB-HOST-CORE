# FC03-I2 player test sheet

**For a later Director-approved session only.** Do not begin a human test until
ordinary route access and the saved telemetry export are qualified and the
Director authorizes play.

## Launch and recording

From the isolated `E:\BLOB-FC03-I2` candidate:

```powershell
npm run preview -- --port 4174 --strictPort
```

Open `http://127.0.0.1:4174/` without query flags. Confirm the candidate branch
and commit before testing. Start Xbox Game Bar recording manually and verify
the visible recording indicator before handing over controls. Aim for 10–15
minutes; stop by 25 minutes maximum. Do not use debug jumps or spawned material.

At the end, press **Shift+T** and confirm the JSON file actually exists. Keep
the video and JSON together and note if either export failed.

## Controls

| Action | Keyboard / mouse | Controller |
|---|---|---|
| Move | WASD | Left stick |
| Move camera | Mouse or IJKL | Right stick |
| Near/Far camera | N | D-pad Left |
| Pulse | X, Space, or left mouse | X |
| Absorb | Right mouse | RT |
| Stabilize | Q | LT |
| Interact / commit when offered | E | A |
| Core inspect ↔ World | F | Y |
| Core Work | G | D-pad Down |

Keep the accepted mappings; do not use debug or experimental bindings.

## Free-play prompts

Start at Surface Wake and follow the world's ordinary openings toward Scar,
Hub and Silt. Experiment naturally; there is no required fixture sequence.
Observe whether movement, camera changes, Core work and regional transitions
remain clear.

At Silt, try selecting material, acquiring and carrying it, stabilizing, pushing
or pulling, aiming and charging Pulse, releasing, and reacquiring the same
grain. If a valid authored seat is reached, try placement and retrieval. Note
what feels intuitive and what is confusing; failed or rejected actions are
useful observations.

- A target being highlighted is not proof the material is held.
- A held-material indication identifies custody.
- Charge progress is not release authorization; wait for the HUD to say the
  launch is ready.
- The direction marker is intended aim, not a predicted trajectory. Judge the
  actual motion, opposition, contact and impact separately.
- Treat placement as successful only when the material is visibly seated and
  the interaction feedback agrees.

Do not claim success from a cue alone. Record where the cues disagree with
what the material actually did. No human readability or audio acceptance is
claimed before this session is authorized and completed.
