# FC04-C — Controller/HUD correspondence

**Status:** Proposed and blocked on Codex FC04-B integration.

| Input | Intended function | HUD/menu expression |
|---|---|---|
| Left stick | Camera-relative 3D movement | No separate ascend/descend prompt |
| Right stick | Camera look or explicit held-material aim | Context says “Look” or “Aim” |
| L3 | Boost | Only when boost is lawful |
| R3 | Recenter camera | Context cue, not a force action |
| LT | Stabilize | Stabilize ring/relationship state |
| RT | Absorb/inward work | Absorb/upward triangle |
| X | Pulse/outward work | Pulse/downward triangle |
| A | Contextual commit or Core grab/place | Available action only |
| B | Cancel/disengage | Cancel or cancel pending intent |
| LB/RB | Target/aim evaluation only if Codex admits | Tab/navigation in menu |
| Y | Inspection or justified context | Core inspection or view |
| D-pad | Host/Core/View/Relationships menu | One standardized shell |
| View/Menu | Status/diagnostics/system menu | Status frame |

## Obsolete presentation

Remove or suppress:

- dedicated ascend/descend prompts;
- generic “A interact” without an actual offer;
- camera-look text where explicit aim owns the right stick;
- duplicate pulse/absorb control hints;
- static debug as ordinary interaction guidance.

Keep keyboard mappings as an accessibility/input-compliance route. They do not
create a separate button grammar.
