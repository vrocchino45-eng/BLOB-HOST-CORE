# FC04-V1 — Shared ownership and interface contracts

## Ownership boundaries

| Layer | Owner |
|---|---|
| Physical input | `ControlMap` + `InputSystem` |
| Input context/arbitration | `InputSystem` + context systems; no region remapping |
| Targeting | `TargetingSystem` and its locked targeting contracts |
| Core verb result | Core and regional physical owners |
| Material identity/custody | Existing ledger/route owner |
| Material motion/contact | Existing route/trajectory owner |
| Charge/launch authorization | Existing launch/route owner |
| Telemetry | Existing causal telemetry observer |
| World presentation | Presentation/route/visual systems |
| Screen-space HUD | `PlaytestHudSystem`/contextual UI only |
| Diagnostics | Optional hidden debug owners |
| Act V/region mode | Future connected route/scene owner; not a duplicate engine |

## Shared interface requirements

The universal contract should expose read-only state for presentation:

```text
movement and camera state
target candidate / target lock / held identity
custody / seat / inventory
verb: neutral, pulse, absorb, stabilize
charge progress / valid charge / launch authorization
intended direction / actual motion
contact / resistance / impact receipt
stability / environmental opposition
Core condition / reserve
Host and regional condition
current context and lawful action
```

No HUD, sensory or Act V owner may fabricate target, charge, success,
resistance or conservation fields.

## Codex interface

Codex owns the universal engineering audit and proposal:

- canonical action names;
- controller arbitration;
- target and aim state;
- custody and release rules;
- combined-verb eligibility;
- shared state contracts;
- authority, receipt and trace-gap rules.

## Copilot interface

Copilot owns presentation architecture:

- Act I–V visual correspondence;
- primitive Act V composition;
- world-space functional feedback;
- standardized HUD hierarchy;
- sensory ownership and event consumption;
- visual keep/delete/disable decisions;
- reference compositions and acceptance evidence.

## Shared integration requirement

Every capability that changes from one act to another must publish the same
logical state shape and consume the same receipt or authoritative readout.
Regional presentation may vary; ownership and state meaning may not.
