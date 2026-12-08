# FC03-I2-Q1 controller test sheet

Use this sheet after the Director schedules a session. Aim for **10–15 minutes of recording**, with a hard stop at **25 minutes**. Begin at Surface Wake in a fresh browser session.

## Launch

Run from the existing isolated FC03-I2 checkout with its installed dependencies. Verify that `git rev-parse HEAD` prints `a87895a60217bc83433b60f0d3cef5d567088fd3` before starting. This starts the candidate through the Vite development workflow used for browser qualification.

```powershell
node .\node_modules\vite\bin\vite.js --host 127.0.0.1 --port 4176 --strictPort
```

Open **http://127.0.0.1:4176/** without query parameters. If the qualification server is already listening there, use that tab. Keep the browser foregrounded and the game focused, and press a controller button after connecting it.

| Action | Xbox-style controller | Keyboard / mouse |
| --- | --- | --- |
| Travel; rise / descend | Left stick; RB / LB | WASD; C / Z |
| Look; recenter | Right stick; R3 | Mouse or IJKL; R |
| Near/Far in World | D-pad Left | N |
| Pulse; Absorb or contextual Flow | X; RT | X / Space / left click; right click for Absorb |
| Stabilize | LT | Q |
| Commit when offered | A | E |
| Inspect; enter Core Work from inspection | Y; D-pad Down | F; G |
| Grip / release eligible Silt grain | Hold LT and tap A | Hold Q and tap E |
| Launch held grain | Hold LT and X until ready. Aim, then tap A while X is still held. | Hold Q and X, then press E when ready. |

## Free play

1. In Surface Wake, approach the moving material and tap **X** as it comes close. If it is identified as compatible, watch it reach Tender. If it is contaminated, follow the Stabilize cue while the packet is close. Look for the newly revealed Listening Fold.
2. Approach the Fold, Pulse when prompted, hold Stabilize for the response, then release when asked. Follow the resulting passage and the Guide through Scar to Hub. In Hub, approach Silt until the entry offer appears and use **A**. If a cue stops changing, capture the cue and what you tried.
3. In Silt, follow the native pressure and material cues. Try holding a grain while moving. Pull with RT in the held-grain context, try a quick Pulse, then charge and launch one when ready. Watch what the current or a surface does to it and try to recover the same grain. You can try a compatible Garden seat if you reach it naturally. Use the native return-fold guidance if it becomes available.
4. Continue naturally if a move is refused. Note the video time for any ambiguous cue, item you cannot reacquire, unexpected motion, camera issue, or misleading contact. Avoid debug jumps and fixture starts.

## Record and export

- With the game in the foreground, start Xbox Game Bar recording with **Win+Alt+R** and confirm the timer. Use the same shortcut to stop. The default capture folder is **Videos → Captures**. [Microsoft Xbox Game Bar recording instructions](https://support.microsoft.com/en-gb/accessibility/windows/use-a-screen-reader-to-record-your-screen-with-xbox-game-bar)
- Before closing the game or recording, click back into the game and press **Shift+T** once, with no other modifiers. Open the browser’s download list and confirm the completed `BLOB_*.json` exists. Note any browser block or missing file.
- Keep the original MP4 and JSON together, with the pinned SHA and any useful video timestamps. Report where the run ended if the route did not complete. Do not exceed the recording cap to finish a route or obtain another sample.
