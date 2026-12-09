# FC04-I interaction and presentation handoff

FC04-B owns controller arbitration and targeting. FC04-C contributes the existing HUD and Status Page presentation, visual hierarchy and development geometry. FC04-I resolves the one source overlap in `src/core/GameRuntime.js` by keeping the FC04-B constructors and adding only the late FC04-C presentation registration. [FC04-B RC2](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/25418de454bb6479da30b63d93a4ead37903d6d5/docs/planning/fc04-b/INTERFACE.md) · [FC04-C implementation](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/1af6502f5b77084b5d3663f7f7811a6c21aaea67/docs/planning/fc04-c/IMPLEMENTATION-REPORT.md)

| Owner | Publication consumed | Boundary |
| --- | --- | --- |
| InputSystem and ControlMap | `input.interactionControl`, normalized menu and action edges | Status consumes one opening-family request or one navigation edge. B closes only the modal and retained physical controls must reach neutral. View→A requests Near/Far and Core→A requests existing inspection. |
| TargetingSystem | `targeting.interactionSelection` with stamp and `interactionAim` with current mount, grain ID/generation and normalized world-space direction | Candidate, selected, relationship, custody and aim are separate. The readout ignores an unavailable selection and unmatched observations. No UI target scan. |
| SiltPressureRouteSystem | `interactionMaterial` and existing route path to the same snapshot | Selected/held material, accepted held motion, authoritative charge/readiness, contact and custody, and the held origin transformed from route local to world. The render sample must match current Host, cell, mount, frame and substep. |
| SiltTrajectoryMemory through SiltPressureRouteSystem | Directed release decision and trajectory release sequence, matched free motion and contact | The existing release sequence links a contact to one physical launch. Position and velocity in these receipts use route-local space. Source behavior, speed and distance units, material quantity and contact coefficients remain unchanged. |
| Fc04InteractionReadout / Fc04VisualDevelopmentSystem | Derived HUD categories and visible world-vector cue | Aim anchors at the owner-published grain position. A cyan arrow shows intended direction; amber indicates an authorized release. The cue is hidden during menu, missing/invalid aim and material handoff. The line expresses intent and supplies no contact or hit prediction. |
| Status Page and Playtest HUD | Existing panels and in-world feedback | Readout distinguishes accepted release, free motion, opposing current, contact, rejection, recovery and placement. A free launch with no contact observed yet is communicated as in flight. A terminal miss needs an authoritative resolution rather than trajectory extrapolation. |
| SessionTelemetrySystem | Existing export and owner-recorded events | No new observer. The existing material event keeps the launch ID and accepted geometry bookkeeping. Release is distinct from world consequence or Host credit. |

## Trial controller

| Input | World assignment |
| --- | --- |
| LS, RS | Camera-pitched free flight and look. |
| LB | Select an eligible canonical candidate. |
| RB + RS | With custody, steer aim. Release RB to resume camera look with aim latched. |
| LT, RT | Stabilize and inward work. Existing F1 Shelf routing owns RT in the eligible per-press context. |
| X | Quick ordinary Pulse. With latched aim and Stabilize, charge and release X to request launch. Rejected or interrupted aimed actions do not fall through. |
| A, B | Contextual commit and cancel. LT+A acquires a selected eligible grain. A can drop or place held material when charge has not claimed the interaction. B cancels aim or a pending charge while preserving custody. |
| Y, L3, R3 | Quick inspection/authored focus, boost and recenter. |
| D-pad | Up Host, Down Core, Left View, Right Relationships. While Status is open, LB/RB cycle. View then A changes Near/Far. In Core Inspection the existing D-pad Down enters Core Work when eligible. |
| Keyboard | WASD with camera pitch, IJKL or mouse look, U selects, H+IJKL aims while holding, Q stabilizes, RMB inward work, X Pulse/charge, E commit, Esc cancel, N Near/Far, Tab Status. |

The exact FC04-I published commit is the shared handoff. Future writes to InputSystem, TargetingSystem and material owners belong to engineering. Future HUD, menu and sensory writes belong to Copilot on a separate branch. Runtime registration or a publication contract change requires one coordinating writer.
