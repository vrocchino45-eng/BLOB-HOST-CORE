# Runtime Capture Index

All files are PNG screenshots from the local browser runtime. The before captures use the exact FC04-I3-E source pin; after captures use this candidate. Main captures were taken with a 1600×900 browser viewport and 1280×720 canvas. Input was synthetic browser Gamepad API, not a physical controller.

## Matched baseline and candidate

| State | Baseline | Candidate |
|---|---|---|
| Act I Surface Wake | `act-i-surface-before.png` | `act-i-surface-after.png` |
| Act I Relationships menu | `act-i-relationships-before.png` | `act-i-relationships-after.png` |
| Act V Mirror entry | `act-v-mirror-entry-before.png` | `act-v-mirror-entry-after.png` |
| Act V selection | `act-v-selection-before.png` | `act-v-selection-after.png` |

## Candidate runtime states

- `act-v-custody-after.png` — held material confirmed by the HUD.
- `act-v-aim-after.png` — intended aim latched; not the resulting trajectory.
- `act-v-charge-after.png` — full charge and readiness shown.
- `act-v-deliberate-release-after.png` — immediately after releasing the charged pulse.
- `act-v-contact-after.png` — near-event world frame; the local telemetry record also contains the authenticated accepted contact response.
- `menu-host-after.png`, `menu-core-after.png`, `menu-view-after.png`, `menu-relationships-after.png` — four status/menu families.
- `view-near-far-after.png` — View menu reflects Near World after toggling from Far World.
- `small-viewport-view-menu-after.png` — reduced viewport capture; actual browser content viewport reported 1000×563 and canvas 800×450.

## Retained earlier captures

`act-i-relationships-menu.png`, `act-v-mirror-entry.png`, `act-v-selection.png`, and `act-v-independent-aim-after.png` are retained from an earlier iteration. They are historical context, not part of the matched candidate qualification. `capture-manifest.json` records exact byte size and SHA-256 for every PNG in this directory.

No human acceptance, physical-controller trial, complete Act I regional run, or miss-and-recovery runtime capture is claimed. Maintained regression tests cover authored miss and recovery witnesses.
