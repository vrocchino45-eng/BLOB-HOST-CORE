# DEV-04A draft human rehearsal package

> **NOT AUTHORIZED TO RUN.** This package is for Director review only. Do not start a human playtest or ask anyone to participate before the Director reviews the bot evidence and gives separate authorization.

## Readiness and launch

The current environment cannot launch the app: `npm ci --no-audit --no-fund` failed resolving the lockfile's configured private package host, and the Vite executable is absent. Do not modify the lockfile or bypass a required dependency. If the Director later authorizes a run, first provision the exact locked dependencies and accepted toolchain through an approved environment, then confirm the current contract and mandatory regressions pass.

Conditional local launch, only after that prerequisite and explicit approval:

1. From the repository root, run `npm run dev` (the existing script binds Vite to `127.0.0.1`).
2. Open the Vite URL with `?flow=1` (for the default port: `http://127.0.0.1:5173/?flow=1`).
3. Begin the normal route at the surface starting cell `CELL_MEMBRANE_NURSERY_001`. Do not use a debug warp for the normal route.
4. Use Shift+1..8 only for separately labeled focused diagnostics; Shift+6 is an existing debug jump, not the normal route.
5. Limit any approved recording to **25 minutes maximum**.

## Verified controls

| Action | Keyboard | Controller |
|---|---|---|
| Move | WASD / Arrow Keys | Left Stick |
| Look | Mouse / IJKL compatibility | Right Stick |
| Interact / commit | E | A |
| Pulse | Left Mouse / X / Space | X |
| Absorb | Right Mouse | RT |
| Stabilize | Q | LT |
| Cancel | Escape | B |
| Boost | Shift | L3 |
| Telemetry export | Shift+T | Not established |
| Manual telemetry marker | Shift+M | Not established |

These are the existing canonical mappings in `src/input/ControlMap.js` and telemetry metadata. Device availability and Silt-specific behavior were not exercised in this environment. Controller button labels may depend on the attached device.

## Ordered observation scenarios

Use the surface route first. Keep a written event/time log; use a separate debug staging scenario only if it is later authorized.

1. **Ordinary baseline:** move, look, and interact without entering Silt; confirm ordinary controls remain responsive.
2. **Silt entry/exit:** enter the normal Silt route, observe the transition, then exit; note whether movement and interaction ownership return.
3. **Target and hold:** acquire an eligible target; note candidate/locked/held visual state and record object identity/generation from telemetry if exposed.
4. **Charge and directed release:** initiate, accumulate, and release a valid charge toward an eligible target. Expected mechanical evidence is a current held identity/generation, a fresh aim, one accepted launch/receipt, one corresponding resource change, and a trajectory/contact result consistent with the chosen direction.
5. **Invalid/stale aim:** repeat with an ineligible or stale aim. Expected mechanical evidence is rejection with a reason, no material release, no accepted receipt, and no unintended Pulse/resource debit.
6. **Interrupted charge:** interrupt with the existing context/cancel/transition behavior. Confirm charge invalidates and ordinary control returns without a launch.
7. **Mount/remount and duplicate edge:** remount, provide a fresh charge, and verify one release per accepted edge; holding/releasing controls must not duplicate launch.
8. **Reserve/recovery and repeated cycle:** record reserve before/after accepted and rejected interactions, then repeat the interaction and check for unintended accumulation or missing recovery.
9. **Flow/contact:** where the route presents an eligible contact, observe whether obstruction/reach, contact phase, accepted flow, and territory result agree.
10. **Ordinary return:** leave Silt and repeat movement and interaction; confirm normal controls remain available.

### Expected visual/mechanical feedback to evaluate

The source state model distinguishes hidden/open/candidate/locked material aim, exposes held identity and charge/launch decision state, and tracks flow contact validity and phase. A human run should establish whether target selection is apparent, charge is distinguishable, launch direction is understandable, and release/contact presentation agrees with the actual acceptance/contact state. **Those visual qualities have not been verified**; record any ambiguity or HUD/camera obstruction without changing runtime presentation.

## Telemetry and recording

- Press Shift+M at scenario boundaries to add the existing generic timestamped manual marker; pair marker order with a written scenario log because the hotkey does not establish a scenario label.
- Press Shift+T to download the existing session telemetry JSON.
- Preserve the unmodified export with the run's date, build/source identifiers, browser/device details, scenario notes, and any screen recording. Do not include private data.
- Review exported state transitions, input ownership, held ID/generation, launch acceptance/rejection reason, resource values, flow/contact state, frame timing, and any repeated-cycle growth.

## Limitations

- No complete directed Silt-flow player-loop bot run, repeated valid cycle, recorded-seed player-loop replay, or human observation exists for DEV-04A. Partial browser sessions are documented in the continuation receipts.
- Deterministic unit tests and controlled-position harnesses are not live gameplay.
- The controller-pulse optional validator is blocked and its `SignalChorusArrivalSystem` import target is missing.
- No fresh CPU/memory or session-stability data exists.
- Human assessment is required for intentionality, responsiveness, readability, and feel; mechanical receipts cannot substitute.

## Windows automated execution status — human rehearsal not authorized

The earlier environment blocker is resolved for isolated automated execution: the accepted Node `22.23.5`, npm `10.9.9`, and Python `3.12.10` tools were recovered, and the existing qualified `three@0.179.1` / `vite@7.1.0` dependency tree was reused without modifying the lockfile. The isolated Vite page started successfully at `http://127.0.0.1:5173/?flow=1`; fresh Edge BOT1 and D11O receipts are summarized in the continuation report.

Continuation 2 added a bounded state-aware natural-route attempt and a separately classified debug-assisted approach. Neither observed an eligible candidate or held grain, and both browser sessions reported build label `HC-031W1` rather than the authorized contract build `HC-SILT-DEV03C`. This does not establish current-contract player-loop readiness. The controller-pulse validator remains blocked, and no human playtest is authorized.

If a later Director-approved human run is authorized, first resolve the browser build identity mismatch and rerun required checks against the exact authorized source/contract. Retain the 25-minute maximum, normal surface start, separate labeling of debug warps, and all existing stop conditions. Do not invite participants or run this draft before explicit Director approval.
