# FC04-B controller trial and ownership

| Physical input | World | Held material | Status and Core |
| --- | --- | --- | --- |
| Left stick | Forward and back follow camera pitch. Lateral follows camera right. | Same camera-relative movement and native carry. | Modal neutralizes world movement. Work retains its existing manipulation axes. |
| Right stick | Look. R3 recenters. | Look unless RB is held. RB + RS steers a world-space direction. Neutral stick and RB release latch it. LS keeps following the camera. | Existing tab navigation and Work ownership. |
| LB | Edge selects the best eligible candidate using the canonical TargetingSystem. | No retarget while a current grip is held. | Previous tab when Status is open. |
| RB | Available until custody is established. | Steer aim and release shoulder to resume camera look. | Next tab when Status is open. |
| LT | Stabilize. | Required for authored grip entry and aimed launch authorization. | Existing Core Work inward depth. |
| RT | Existing inward work. An eligible Shelf press remains owned by F1 Flow. | Existing routed inward material pull. A press started while holding material cannot switch to Shelf Flow. | Existing Core Work outward depth. |
| X | Ordinary Pulse. | Without latched aim, native outward work. With latched aim, hold to charge and release X to request one launch. Interrupted and undercharged attempts cannot emit ordinary Pulse. | Modal and Work suppress gameplay dispatch. |
| A | Authored commit. When an eligible material has been explicitly selected, LT+A requests acquisition. | Owner-mediated drop or valid placement, when X does not own the attempt. | View then A requests Near/Far. Core then A reuses authored focus/inspection. Core Work retains grab/place. |
| B | Cancels a deliberate selection or goes to the existing world cancel path. | Cancels aim/charge and preserves custody. | Closes Status without sending a world B. Normal inspection handling is retained. |
| L3 / Y | Boost / existing authored focus and quick inspection. | Same context rules. | Core Inspection D-pad Down retains Core Work entry. |
| D-pad / View / Menu | Up Host, Down Core, Left View, Right Relationships. View/Menu retain Status access. | Opens the same modal. Aim and charge are interrupted and custody remains with the route. | D-pad Left/Right or LB/RB navigate the existing Status tabs. Modal exit waits for neutral gameplay inputs. |

Keyboard uses WASD or arrows and mouse/IJKL look. U selects. H+IJKL steers held aim. Q stabilizes, X charges or Pulses, RMB is inward work, E commits, Escape cancels, N requests Near/Far, and Tab opens Status. Existing Core Work keyboard context and depth remain. C/Z and Page Up/Down have no ordinary vertical flight demand in this profile.

**Trials and unresolved choices.** LB/RB, sequential X release, LT as a launch qualifier and Y as a fast inspection/authored-focus shortcut remain choices for joint review. A Core-family Status shortcut does not own the Core Work lifecycle. The current modal consumes family requests as entry events and retains its legacy tab layout; its final family content, active-family captions and visible prompts need FC04-C. Exact held conflict messaging and whether B should offer a separate deliberate drop remain Experience decisions.

| Disposition | Source and owner | Change in FC04-B |
| --- | --- | --- |
| Replace | `src/input/ControlMap.js`, `src/input/InputSystem.js` | Remove raw shoulder/D-pad vertical demand from the active flight profile. InputSystem owns explicit selection, aim-demand, modal rearming and charge claims. Existing older direct harnesses can still exercise their original profile. |
| Keep | `src/player/PlayerMovementController.js`, camera and Core Work owners | The existing camera-forward + right basis interprets free-flight inputs. Native current, contact movement, attachment/release, camera pitch, Work and authored crossing remain in their existing paths. |
| Contextually disable | `src/targeting/TargetingSystem.js` | Disable legacy gamepad click-lock publication and LT+RS redirect in this profile. Preserve ambient canonical attention for authored route/verb consumers and keep deliberate selection stable ahead of ambient scoring. Relationships release when the owning attention changes. |
| Replace within profile | `src/routes/SiltPressureRouteSystem.js` | Feed existing eligible grains into canonical selection, skip legacy local candidate picking under FC04, and authenticate the selected identity and X-up intent before using the existing physical grip, release and custody. Keep native material delivery, trajectory, support, contacts, accounting and region completion. |
| Keep | `src/interaction/VerbCompositionSystem.js`, `src/player/CoreFlowSystem.js`, territory receiver and ledger owners | Unclaimed Pulse/Absorb/Stabilize retain ordinary arbitration. Real Anchor/support, authored Flow contact, receipt identity and conservation remain independent authorities. |
| Coordination pending | Status Page, Playtest HUD, world-space target cues, audio and launch presentation | Preserve the original owners. FC04-C should demote legacy duplicates contextually and consume actual selected, held, aim, authorized, launch and contact state. Aimed charge is removed from the generic Pulse hold, including generic Pulse visuals and charge audio; the correct directed cue needs FC04-C. |

## Combined verb status

- Stabilize + Pulse and Stabilize + Absorb remain active in existing world composition and native Silt push/pull. Aimed X is a separately owned release claim and retains the Stabilize eligibility check.
- Pulse + Absorb remain native held components with existing resultant motion and no new ordering rule. The trial leaves analog inward work and verb effects with their accepted owners.
- Anchor is the real existing support/attachment condition. Existing attached-context behavior remains active where authored; this trial qualifies no new Anchor + Pulse or Anchor + Absorb outcome.
- Flow + Stabilize retains existing F1 selected receiver, contact and settlement. Flow + Pulse remains subject to the existing per-press and verb rules; no new mixed transfer was introduced.
- Pressure, normalized Flow, operational reserve, material custody and retained receipts have separate semantics. Calibrated energy/attachment/construction remain outside this admission.
