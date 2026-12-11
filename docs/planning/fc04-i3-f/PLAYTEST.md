# FC04-I3-F Director playtest

Use the reviewed `candidate/fc04-i3-f` checkout and the isolated production build. There is no required route or checklist. Aim for **10–15 minutes** and stop recording by **25 minutes**.

## Launch

The prepared build is served at `http://127.0.0.1:4177/`. Open that address without query parameters in a fresh tab. Start from Surface Wake. If the preview needs restarting, run this from PowerShell.

```powershell
Set-Location 'E:\BLOB-FC04-I3-F\repository'
git rev-parse HEAD
node node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port 4177 --strictPort --outDir ../evidence/playable-build
```

Compare the printed checkout commit with the published candidate before recording.

## Controller reference

| Action | Standard Xbox controller |
| --- | --- |
| Fly and look | Left stick follows camera pitch. Right stick looks. L3 boosts where available. R3 recenters. |
| Select and stabilize | LB selects from the current interaction candidates. LT stabilizes. |
| Interact and carry | A commits when the world offers it. With the eligible material selected, LT + A acquires it. LT + A again releases the held material. |
| Affect and aim at material | X pulses or pushes. RT absorbs or pulls in the supported context. On the selected compatible Shelf, RT supplies Flow. With a specimen held, RB + right stick aims independently. Hold and release X with Stabilize and a latched aim for a directed launch. |
| Menus and framing | D-pad Up opens Host, Down opens Core, Left opens View, Right opens Relationships. In View, A changes Near/Far and closes the menu. Reopen View to switch back. B closes or cancels. |
| Inspection and Core Work | Y requests inspection or authored focus. Down from Core Inspection enters Core Work. A grabs or places, D-pad Left/Right selects a piece, and LT/RT moves a held piece inward/outward. B backs out. |
| Mirror visit and return | From Surface Wake, open Relationships with D-pad Right and press A on the development offer. The same menu offers return to the Surface Wake position. |

## Explore naturally

Follow whichever current, destination, or piece of matter catches your attention. The Mirror is an optional short visit for comparing the same controls in a simpler scene. You can stay in Act I for the whole recording.

- When you pick a target, does it remain clear what is selected, what is held, and what you can affect?
- When you move, aim, charge or release, can you tell the intended direction from the material's actual motion and response?
- When a new route opens or a region responds, can you tell what caused the change and how to get back?
- If a cue competes with the scene or becomes difficult to read in Near or Far, keep that moment in the recording. A short description and a rough timestamp are enough.

## Record and export

1. Focus the game tab. Start **Xbox Game Bar** recording with **Win + Alt + R**, or open the Capture widget with **Win + G**. Confirm the recording indicator.
2. Play normally. Keep the run within the 25-minute recording cap.
3. With the game tab focused, press **Shift + T** and confirm that the browser saved a `BLOB_*.json` file. Open the Downloads list if needed. Export before closing or refreshing the tab.
4. Stop recording with **Win + Alt + R**. Keep the MP4 from Game Bar's Captures location and the downloaded JSON together. Include the commit SHA and any timestamps you want reviewed.

[Engineering and visual evidence](DIRECTOR-REPORT.md)
