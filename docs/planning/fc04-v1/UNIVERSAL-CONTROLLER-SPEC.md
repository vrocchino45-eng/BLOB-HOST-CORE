# FC04-V1 — Universal controller specification proposal

**Status:** Proposal for Director approval. This document does not change input
or gameplay.

## Design principle

Separate logical intentions. Reuse the smallest existing button set.
Context may authorize or reject an action, but must not silently remap an
intent while the player is moving or looking.

## Canonical proposal

| Intent | Controller | Keyboard | Meaning | Do not use for |
|---|---|---|---|---|
| Movement | Left stick | WASD/Arrows | World or Core-work movement by context | Looking |
| Vertical movement | RB/LB and D-pad up/down | C/Z, Page Up/Down | Ascend/descend | Force application |
| Looking | Right stick | Mouse/IJKL | Camera and view direction | Selecting material |
| Near/Far | D-pad Left | N | Independent view mode in World | Core Work entry |
| Target attention | Right stick plus Stabilize context | Aim/camera plus LT | Attention lock or relationship candidate | Implicit custody |
| Custody/acquisition | LT + A when valid | LT equivalent: Q + E | Acquire, hold or extract | Generic interact |
| Stabilize | LT hold | Q hold | Maintain relationship and resistance | A stand-in for selection |
| Pulse | X tap/hold/release | Left mouse/X/Space | Outward work and charge/release depending context | Generic commit |
| Absorb | RT hold | Right mouse | Inward work, attraction or extraction | Generic interact |
| Commit/accept | A/E edge | E | Deliberate world commitment, grab/place in Core Work | Every proximity prompt |
| Cancel/release authorization | B/Esc | Esc | Cancel context or decline relationship | Pulse/Absorb |
| Core inspect | Y | F/V | Toggle view/inspection | Core Work entry |
| Core Work | D-pad Down from inspection | G from inspection | Enter the Core arrangement context | World menu |
| Status | View/Select or Menu/Start | Tab | Diagnostic/menu context | Gameplay state |

## Recommended arbitration

1. **Movement** remains independent of camera and verb state.
2. **Look** remains independent of player steering.
3. **Target attention** is not custody. Selection is only a candidate relationship.
4. **LT** starts Stabilize and can maintain an eligible relationship; it must not
   accidentally acquire material or anchor the player.
5. **A/E** commits only when the authoritative contract offers a valid action.
6. **X** pulse includes quick, held and charged release meaning only where the
   actual owner authorizes it.
7. **RT** is Absorb/Flow demand where the active context defines it. It must not
   be overloaded with acquisition, commit or global camera commands.
8. **B/Esc** declines or cancels only. It must not be an alternate action.

## Combined verb policy

Only combinations with verified physical dependencies may be displayed or
bound:

- Stabilize + Pulse.
- Stabilize + Absorb.
- Anchor + Pulse.
- Anchor + Absorb.
- Pulse + Absorb.
- Flow + Stabilize.
- Flow + Pulse.

Anchor is not authenticated until a support/attachment owner exists.
Pulse+Absorb is a bounded opposing or alternating relationship, not a
replacement for independent verbs. Flow combinations require supported source,
sink and coupled outcome receipts.

## Conflicts and remove targets

- Do not use A/E as a generic "interact" for every proximity.
- Do not use camera movement as target selection.
- Do not use D-pad Left for Core and Near/Far simultaneously.
- Do not use LT for both stabilization and acquisition except in an explicitly
  named and rendered composition such as custody-by-hold.
- Do not add a separate diagnostic button where the status page or existing
  View/Back surface can expose it.

Keyboard remains an accessibility/compliance path, not a competing schema.
