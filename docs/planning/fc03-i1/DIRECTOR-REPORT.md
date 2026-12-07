# FC03-I1: physical, controller and sensory convergence

Status: isolated candidate for Director review, not production admission or
human acceptance. Foundation: FC03-P `e39dd39e38656528c0f40d1ff16fa4e0db2080e8`;
selective sensory reference: FC03-C `860a967996bd0c43ef45d37d0fc7bd70c4e89574`;
common FC02 ancestor: `83daf977d77f8496f9c6078eca5fb9941988d855`.
The commit containing this report is the candidate identity.

## Controller comparison and integration

| Recovered reference | Decision |
| --- | --- |
| HC-003I: A Absorb, triggers vertical | Historical alternative; do not override the accepted FC02 layout. |
| HC-004QC: Pulse edge and contextual A alias | Keep current Pulse ownership, not the old context-dependent alias. |
| F1-G and FC02: independent D-pad Left Near/Far | Keep camera switching independent of movement and material custody. |
| LS1: LT+A grip, brace, Pulse push, Absorb pull, intentional seating | Reuse existing custody, targeting, held motion, seating and release owners. |
| CX01/CX02 lock and drag experiments | Comparison only; no unapproved new binding or claim of physical anchor. |

Current world pad: left stick movement, right stick camera, RB/LB vertical,
D-pad Left Near/Far, X Pulse, RT Absorb/Flow arbitration, LT Stabilize/grip,
A interact/commit, B cancel, Y Core inspect, D-pad Down Core Work.
The existing context determines what is legal; aim is not possession, intent
lock is not an anchor, and charge is not release authorization. No mapping was
changed. Controller tests use mounted simulated standard-pad input, not a
physical controller.

## Shared sensory contract

The route remains the single physical owner. Presentation consumes
`frameState.siltPressureRoute.materialInteraction`, schema
`blob.silt.material-interaction.v1`, with current mount, frame and substep
witnesses. `chargeProgress01` adds fresh held-grain charging progress;
`charge01` remains valid charge and `launchReady` is the authorization.
The contextual HUD distinguishes charging, ready and rejected launch.
A transient line is validated **intended direction**, not a predicted or
actual trajectory. Existing selected/held brackets and tether remain; downward
and upward triangles mark accepted outward and inward held motion. A brief
ring and restrained world-bus sound follow a matching actual surface-contact
receipt, not target selection or a launch request. Rapid distinct contacts
are sound-throttled, not removed from physics or telemetry. The HC027D1 mix
and its calibrated headroom are unchanged; human listening remains unverified.

The FC03-P observer remains the only material telemetry observer. It exports
`silt.material.interaction`, preserving owner IDs and provenance; missing
sequence ranges in decision, attempt, held and free rings produce
`trace-gap`. Contact and pair histories have no global overflow counter, so
unseen overflow cannot be reconstructed. A normal Shift+T session export
contains the same material evidence; tests serialize and inspect the JSON,
but a saved browser download has not been verified here.
See the [shared contract](../fc03-p/MATERIAL-INTERACTION-CONTRACT.md).

## Maturity and remaining physical dependencies

F0 = designed, F1 = independently implemented, F2 = independently tested,
F3 = production source, F4 = active runtime, F5 = normal gameplay accessible,
F6 = human-tested and accepted. F levels below describe evidence, not a
blanket promotion of a system.

| Wave 15 need | Evidence and maturity | Still required for V19 |
| --- | --- | --- |
| Stable manipulation, selection versus custody, outward/inward work | Mounted FC03-P/I1 standard-pad tests show same-grain carry, stabilized push/pull, charge, release, opposition and reacquisition: F4 in mounted route; F5 from ordinary entry unresolved. | Complete a repeatable, from-entry player loop and human evaluation. |
| Intent, direction, outcome and event presentation | Current read model drives charge cue, directional line and receipt-backed impact; mounted tests exercise cue state and receipt deduplication: F4 mounted. | Rendered Near/Far readability, truthful rejected/interrupted feedback and audible impact under actual play remain unverified. |
| Stabilize + Pulse / Stabilize + Absorb | Existing held motion, brace and accepted local contact: F4 mounted, not a calibrated force claim. | Establish human-readable resultant motion and qualified support/resistance. |
| Anchor + Pulse / Anchor + Absorb | F0 for authenticated physical support. Existing local brace is not a load-bearing anchor. | Qualified support/attachment owner and receipts before representing these combinations. |
| Pulse + Absorb | F0 as a combined physical outcome; input/arbitration and independent owners do not establish simultaneous work. | A supported combined physical response and explicit arbitration witness. |
| Flow + Stabilize / Flow + Pulse | F1-F4 only for existing separately qualified Flow/reserve paths, not a new combined energy outcome. | Source/sink and authenticated coupled-response evidence; no invented E* or transferable energy. |
| Placement, extraction, material conservation | Authored placement fixture and normal pad interaction preserve the same grain and eight units: F4 mounted. | Unstaged route access, human usability and general geometry remain open. |
| Pair contact, persistent attachment, structural closure | PI04 is independently tested behind its existing development opt-in; production ordinary activation and player-created collisions remain unresolved. | Separate admission; preserve PI04 numerical gate and do not infer persistent attachment or fracture. |

IN05 remains protected, IN06 isolated, M01 unqualified, Wave 15 V19 gated
and Wave 16 unopened. Existing regional progress, chemistry, Core work,
3-to-6-to-12 grammar and operational Flow are not replaced.

## FC03-P2 integration

The concurrent provisional FC03-P2 compatibility contract at
`68aa71c11e0586b039e464b21803336df5f8bccf` proposes an optional, current-step
material inventory snapshot under the same schema and owner. This candidate
does not implement it. Preserve its null/off-mount semantics, unit identity,
generation, custody, representation and eight-unit conservation; do not
mistake inventory for a receipt, contact, support or energy. Reconcile route
publication and telemetry together, retain the single observer and our
`chargeProgress01`, preserve receipt IDs and gap disclosure, then rerun the
mounted and normal-route tests. No second telemetry stream is needed.

## Evidence and boundaries

- The combined FC02/FC03-P/I1, regional, ecology and cascade-presentation
  run passed 219/219; static Hub route contract passed 5/5. The combined
  run includes staged Silt fixtures and does not prove a continuous natural
  Surface-to-Silt traversal. The TAP evidence SHA-256 is
  `ef69ef31cc68f129de6c9a8f299b8346fee86d12c8916228b5becf88b35c8c8f`.
- The production build passed with Vite's existing large-chunk warning.
  Reproduction commands are in [test results](TEST-RESULTS.md).
- The tests exercise moving and stationary carry, native opposition,
  actual contact, rejected/stale aim, remount, release, reacquisition,
  placement and extraction. Fixture relocation for seating is not ordinary
  route navigation. They are not human gameplay or a visual/audible review.
- FC02 human telemetry measured 5,843 callbacks in 488.691 seconds
  (11.956 Hz), with a 2,538.7 ms maximum gap. It shows significant work
  but does not isolate Game Bar recording overhead.
- Human playtest readiness is **conditional, not approved**: ordinary route
  completion, physical controller, both rendered camera scales, audio level,
  real recording and saved telemetry remain to be verified after Director
  review. No human test was initiated.

The [changed-files manifest](CHANGED-FILES.md) lists the exact candidate
delta. No production merge, historical gate promotion, dependency upgrade,
or Wave 16 work is included.
