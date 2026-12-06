# FC03-C: controller and sensory candidate

Status: isolated integration candidate, **not acceptance or human-playtest approval**.
Foundation: FC02 `83daf977d77f8496f9c6078eca5fb9941988d855`.
Branch: `candidate/fc03-c-sensory`. The commit containing this report identifies
the exact candidate; historical runtime display labels are unchanged.

## Recovered controls and language

| Reference | Relevant finding | Candidate decision |
| --- | --- | --- |
| HC-003I controller comfort | Left/right sticks move/look; X Pulse, but A Absorb and triggers vertical. | Historical layout conflicts with FC02; do not restore it wholesale. |
| HC-004QC Pulse fix | X rising edge and contextual A pulse-listen alias. | Preserve FC02 input ownership and Pulse edge/hold semantics, not the old contextual alias. |
| F1-G `e23a792bb55cc64c6fd42a9cf62bd9859c276cca` vs FC02 | `ControlMap.js` differs only by added Near/Far descriptions; the input implementation also gained directed-launch handling. | Retain FC02 mapping and independent D-Pad Left Near/Far. No remap. |
| LS1D1D2I, LS1D1D2N1, LS1D1D2O1 and LS1E1T | LT+A grip, A/LT release, outward Pulse, inward Absorb, bracing, site seating and trajectory; camera is required for aimed acquisition. Historic matrix separates intention and actual owner decisions. | Preserve existing grip, target and trajectory owners and their cue language. |
| Wave 15 CX01-A, `5d29d01`, and Wave 1 | CX01 reports conflicts among Flow, Absorb, grip, camera and Core Work; proposed lock/drag are not production acceptance. Wave 1 preserves actual 3/6/12 Core profiles. | Do not implement speculative remaps or claim isolated experiments are admitted. |
| HC017A and HC027D1 | Pulse expands outward, Absorb draws inward, Stabilize regulates; preserve event-anchored calibrated audio. | Reuse existing presentation; do not create an audio/physics owner. Audio was not newly qualified here. |

The pinned development archive index at `edaa18ab8bede56d910475ba74c549c5667cba09`
is a historical navigation reference, not proof of live acceptance. The
Connection 62 patch was validation-only; LS1 sources and the later CX01 study
provide the more specific interaction evidence above.

Current world controller: left stick movement; right stick camera; RB/LB
rise/descend; D-Pad Left Near/Far; X Pulse; RT Absorb/pull; LT Stabilize/grip;
A interaction/commit; B cancel; Y inspect; D-Pad Down enters Core Work from
inspection. Core Work retains its own context. In Silt, after absorbing the
porous packet, hold LT, aim at a surfaced eligible grain and press A to grip.
While holding LT, quick Pulse pushes and RT pulls; hold X and press A when ready
for directed release. Ordinary A or LT release retains the existing rules.
Keyboard equivalents and the normal Surface-to-Silt route remain in
`docs/planning/fc02/PLAYTEST.md`.

## Implemented and sensory-state contract

- The existing contextual HUD now displays held-grain Pulse charge, an offer
  only when `siltPressureRoute.materialLaunch.ready` is true, and rejection
  information. Stale/invalid aim asks for aim adjustment; other rejections
  ask for a fresh Pulse. Keyboard/mouse and controller controls are shown.
- Existing candidate and held brackets/tether retain LS1 feedback. A transient
  blue line starts at the held grain and points along the **current validated
  launch intention** only when the existing route says it is ready. This is
  not a trajectory prediction or an impact/recipient claim. It disappears
  when aim becomes stale, charge ceases to be eligible, or the grip ends.
- The read-only session observer records existing route decisions for grip,
  held motion, release, contact and placement; rejected launch attempts; and
  actual free-contact receipts. Decision sequences and contact receipt IDs
  prevent repeated snapshots from duplicating events. It reports a gap when
  the bounded decision ring has already rolled past the observer. The contact
  ring has no equivalent global overflow counter, so missed contacts cannot be
  reconstructed. Existing session event limits still apply. No event asserts
  successful contact from intention or an intended target.
- The Shift+T JSON contains `silt.material.decision`, `silt.material.contact`,
  `silt.material.launch_rejected` and, where needed, `silt.material.trace_gap`
  with developer-only owner evidence. No simulation, ownership or progression
  is driven by these events.

FC03-P published contract `9666e7cf38cf4353921c9b6f6b8b46e48d95c566`
describes `blob.silt.material-interaction.v1` and its own telemetry event
schema. Its subsequently published candidate
`e39dd39e38656528c0f40d1ff16fa4e0db2080e8` implements that read model and
observer. FC03-C remains based on FC02 and uses its route fields; these
candidates have not been integrated or tested together. Both change the route
and telemetry systems. Integration must reconcile those changes and use
**one** deduplicated observer, preferably consuming the FC03-P read model;
preserve source IDs, actual-contact attribution and gap/overflow disclosure.
Do not count the two event streams as independent physical outcomes.

## Evidence and limits

- Mounted Silt/Flow/Near-Far/contact run:
  `node --test scripts/testPI03FreeMaterialContact.mjs scripts/testF1SiltFlow.mjs`
  passed 35/35. It includes a real owner-produced contact, its serialized
  telemetry, and both mounted standard-gamepad and keyboard launch cues.
- Complete directed-launch run:
  `node --test scripts/testPI02DirectedSiltLaunch.mjs` passed 14/14, including
  rejected stale aim, no false release, remount deduplication, Core Work and
  existing launch/reserve behavior. These are mounted simulations, not a
  human controller session or a rendered readability test.
- `npm run build` passed; Vite reported its existing large-chunk warning.
  A no-query browser startup reached Surface Wake. No automated gameplay
  inputs or human playtest were performed.
- FC02 human telemetry: 5,843 callbacks in 488.691 wall seconds (11.956 Hz),
  maximum gap 2,538.7 ms. Initial Surface window median registry/render work
  was 58.7/55.4 ms. A Silt long-gap record attributed 354.6 ms to the prior
  registry and 47.4 ms to render. These measurements establish substantial
  runtime work, but do not isolate recording overhead.
- A separate 12.21-second no-input Surface browser observation yielded
  82 callbacks (6.72 Hz), median gap 133.4 ms, p95 250.1 ms; the page was
  visible but unfocused. Recording state, browser/GPU comparability and
  workload were not controlled. It is not a recording-on/off comparison.

**Open before acceptance:** controlled recording-on/off profiling under
matching conditions; rendered visibility of the new line in both cameras;
human/controller evaluation of targeting, motion, charge, impact, and audio;
outcome-specific sound and impact presentation; full FC03-P integration and
telemetry reconciliation. The cue does not show predicted curved motion or
competing-force magnitudes. This bounded candidate does not claim complete
sensory convergence, physics acceptance, or production readiness.

## Changed-files manifest

1. `src/ui/PlaytestHudSystem.js`
2. `src/routes/SiltPressureRouteSystem.js`
3. `src/core/SessionTelemetrySystem.js`
4. `scripts/testPI02DirectedSiltLaunch.mjs`
5. `scripts/testPI03FreeMaterialContact.mjs`
6. `docs/planning/fc03-c/DIRECTOR-REPORT.md`

No production merge, dependency update, controller remap, historical-gate
promotion or human playtest is authorized by this report.

## Reference preservation incident

A fetch in the FC02/FC03 shared local repository was mistakenly run with
`--prune`. It removed the stale local remote-tracking pointers
`origin/BACKUP-HC031N1-WRONG-PARENT` and `origin/feature/f1-flow-silt-circuit`,
which the remote had already deleted, and advanced two other local
remote-tracking pointers to the remote's current values. It did not delete or
modify remote branches. Separate local historical branch pointers still exist:
`BACKUP-HC031N1-WRONG-PARENT` at `991b711ec0fb7620a9136f5cf7fceb099ac670b2`
in the original repository and `feature/f1-flow-silt-circuit` at
`d7517ee78361bed2c50dc726472b9a2aa099331a` in the shared repository. The
deleted tracking pointers' prior exact values were not verified, so those local
branches cannot be asserted to be identical replacements. No history cleanup
was performed; further fetches must not use prune.
