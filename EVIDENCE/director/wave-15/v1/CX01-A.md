# CX01-A Silt positional control and controller audit

Audit for M01 precision interaction. Source `1d4e4c649723a10288dc18accd99a60cbaeb9d5a`. Scope is native input/Flow replay, measurement, conflict analysis, and candidate contracts. Preserve movements, ordinary mapping, F1 Shelf ownership, camera, targeting, Silt grip/seat, world progression, chemistry and audio. No code deletion, permanent mapping, active station keeping, surrounding-material damping or CX02 runtime. Keep live owners. Delete or disable none. Keep the staged browser witness and candidate state diagrams outside gameplay.

## Ownership and conflict matrix

| Physical input or relationship | Existing owner and behavior | Candidate conflict |
| --- | --- | --- |
| Left stick / WASD, right stick / mouse or IJKL | `src/input/ControlMap.js` maps intent and look separately. `src/core/GameRuntime.js` owns camera and frame transitions. `src/player/PlayerMovementController.js` resolves movement and authored surface projection. | A camera-relative 3D frame must let looking remain independent of propulsion. Test pure pitch, steep angles, vertical/reverse travel and view switches. Capture/inertial frame handoff needs an explicit no-kick witness. |
| L3 / Shift, R3 / R | L3 is held boost. R3 is camera recenter in the audited map. Drag is native fluid-slip damping, with no R3 drag mode to compare in production. | A proposed R3 drag configuration collides with recenter. L3 selected boost and actual propulsion need separate state. Compare held, toggled and hybrid with configurable activation and no stick gating. |
| RB/LB | Lift/lower in world. Menu tab inputs when status is open. `InputSystem.js` gates bumper lift on the status context. | Preserve tab access and avoid pressed-edge leakage across open and close. Camera-relative flight would need independent vertical usability evidence before bumper reassignment. |
| RT / right mouse, LT / Q | Default RT is Absorb. Experimental Silt `SiltFlowTrigger` arbitrates RT per press by context and canonical eligible target. Keyboard right mouse remains Absorb. LT stabilizes or moves a held Core Work piece inward. | Separate Flow and Absorb access must survive any future remap. Preserve per-press lockout, Core Work depth and menu/inspection cancellation. Never infer a retained active transfer from holding RT. |
| A / E | Deliberate commit, Core Work grab/place, and route-native Silt grip/release with Stabilize. `SiltPressureRouteSystem.updateSiltGrip()` and `SiltGripAuthority` hold material custody. | Reuse the deliberate engage/release grammar. Reusing grip custody or broadly claiming A would conflict with grain, transition and workspace ownership. |
| B / Escape, Y / F | Cancel and Guide/authored focus or Core Inspection. `InputSystem` arbitrates context, and the app owns inspection/work state. | Prefer an explicit cancellation request, released trigger edges and suspension across context changes. Protect normal Y entry and B/Cancel. |
| D-pad and View/Start | Status, menu navigation, experimental Near and context-specific Core Work controls. | Workspace candidates must keep arrows/D-pad navigation, viewing, inspect/work and independent camera observation available. |

`TargetingSystem` owns canonical selection. `SiltFlowContract.js` checks a press and relationship. `CoreFlowSystem` owns contact geometry, and `RegionalTerritoryExpansion` owns actual Shelf acceptance. `CoreRadialPerformanceSystem` settles reserve. `CoreTendrilSurfaceContactSystem` presents real support/reach, and the Core movement support owner authorizes attachment. Aim assist, directional help, lock, receiver operation and physical support are distinct. Receipt, grain, or progression authority stays with its native owner.

## Candidate state sequence

```mermaid
stateDiagram-v2
  [*] --> Free
  Free --> Established: Canonical receiver and valid contact
  Established --> LockedIdle: Explicit eligible A edge
  LockedIdle --> Operating: Fresh Flow action and receiver acceptance
  Operating --> LockedIdle: Demand released or capacity exhausted
  Operating --> Suspended: Contact invalidated
  LockedIdle --> Suspended: Range or obstruction invalidates contact
  Suspended --> LockedIdle: Same receiver revalidated without auto-transfer
  LockedIdle --> Free: Explicit A release or Cancel
  Suspended --> Free: Cancel or identity/mount changes
  Operating --> Free: A release or context exit
```

This is a proposal for CX02. Bind one target, receiver, Host/cell/mount, generation and establishment stamp. A fresh A edge can claim only a clear, eligible Flow offer with no conflicting grain or commit claim. Keep identity independent of camera orientation. Recheck obstruction, compatibility, actual reach, fresh press, source and capacity at execution. Suspension neither settles remote transfer nor reacquires a different receiver. Release or context exit clears operation before later samples, and stale input or mount changes fail closed. A lock changes intent lifetime only. The existing support authority alone can hold physical position. Receiver acceptance, bounded reserve and exactly-once transfer stay authoritative.

## Required comparisons, all proposals except native A

| Case | Design question | Required discrimination |
| --- | --- | --- |
| A · Existing | What moves the Core with no steering input? | Record target-relative drift, fluid slip, reserve debit, current and release. |
| B · Toggled drag | Can stronger passive damping improve precision without hidden acceleration? | Compare configuration selection to measured force, braking and overshoot. Evaluate damping relative to medium and separately consider an explicit inertial brake. Keep surrounding material motion unchanged. |
| C · Persistent lock | Can stable identity simplify operation despite view changes? | Same target on camera move, suspend beyond eligible contact, no automatic transfer, clean A/Cancel exit. |
| D · Lock and drag | Does explicit lock together with passive damping reduce mandatory pressure and corrections? | Each mechanism must have independent evidence from B and C. Opposite-stick release and transitions remain smooth. |
| E · Lock with support | Can independently authorized support improve repeatability? | Require a real support/constraint and separate load record. Observe same receiver, control continuity and deliberate disengagement. |

Priority is a CX02 isolated Intent Lock comparison **A versus C**, followed by an independently gated passive drag comparison B. Defer D and E until the individual mechanisms and physical support are evidenced. Test single-action fundamentals, hysteresis and press/release rights, unchanged motion on look-only input, precision frame entry/exit, accidental L3/R3 actions, independent Flow and Absorb, two-handed burden, keyboard/controller intent parity, configurable assists, and a conceptual direct touch equivalent for selection, Core Work and construction. An advanced engineering setup must remain possible without requiring advanced dexterity. Measure controller feel with a focused human retest. The original CX-F01–CX-F35 item text and additional Director decision records were unavailable. This audit preserves their identifiers and the supplied F1–F9 requirements and A–E comparison without reconstructing unseen entries.

## Reproduction and acceptance

[Matched native input evidence](CX01-measurements.json) records neutral Flow, matched no-RT control, outward/corrective input, and look-only observation. The exact starting pose and Core setup are staged. The current route, input arbitration, movement, targeting, receiver, reserve and custody run natively after setup. No unlocked flight configuration or persistent lock was executed. The automated result cannot stand in for an unassisted physical-controller approach. Counterfactual cases B–E remain contract comparisons. Retest mounted control parity, Core Work depth, camera-independent observation, Flow ownership, Silt grip/release, route transitions and the byte-identical build before considering implementation.
