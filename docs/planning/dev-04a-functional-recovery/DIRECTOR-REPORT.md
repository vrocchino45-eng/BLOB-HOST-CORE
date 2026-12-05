# DEV-04A Functional Integration Recovery — Director Review

## Disposition

The DEV-04A candidate already contains the cumulative PI02 production source. A direct Git comparison disproves the hypothesis that its runtime was built from an earlier or partial gameplay tree: `2f90256a1047b748bf99f7aec39b70b2ed1aeffe` is an ancestor of `079fbff33ad6b5dc64d62089d70f97a28496889d`, and both commits have the same `src/` tree (`ca6aeebcd4a0d4a08cd4a38040c8558357229ed9`). No omitted PI02 gameplay patch was found to recover.

The isolated branch `recovery/dev04-functional`, based at the PI02 provenance commit, is therefore a source-equivalent recovery candidate—not a gameplay improvement over DEV-04A. No production source, test, contract, protected ref, stash, or historical artifact was changed. Do not treat this report or the passing controlled tests as qualification of the natural Silt player loop.

## Lineage decision

- The human-accepted F1-G identity is `e23a792bb55cc64c6fd42a9cf62bd9859c276cca`.
- DEV-04A's runtime ancestor is `d7517ee78361bed2c50dc726472b9a2aa099331a`.
- The cumulative source checkpoint `2f90256a1047b748bf99f7aec39b70b2ed1aeffe` descends from both F1-G and d751 and includes the WC01, CH01–CH03, CC01, and PI02 source lineage.
- DEV-04A candidate `079fbff33ad6b5dc64d62089d70f97a28496889d` descends from that checkpoint. The later DEV-04A commits add tests and documentation; `git diff 2f90256 079fbff -- src` is empty.
- The source tree is not evidence that every feature is reachable through ordinary play or human-accepted. The current browser title (`HC-028A`), source build identifier (`HC-031W1`), and historical contract (`HC-SILT-DEV03C`) remain mismatched.
- Later Wave 15 PI03–PI08 work at `d0cd9a02b439529c68bbcc0c870038d079c33342` remains isolated and unqualified. It was not imported. MF-04 commit `b250f2247f1865e70735e94e71718d6f943b6105` is a test-only waypoint diagnostic: it reached its nominated waypoint but recorded no new grip, absorption, transfer, or receipt. Its isolated evidence does not justify a runtime merge.

## Functional integration matrix

F0–F6 are assessed separately; `unresolved` means the available evidence does not establish that level.

| Capability | F0 designed | F1 implemented | F2 independently tested | F3 production source | F4 active runtime | F5 normal gameplay | F6 human accepted |
|---|---|---|---|---|---|---|---|
| Silt pressure, rib brace, porous appetite, and route recovery | Yes | Yes | Yes: Silt suites | Yes | Yes: route owner is installed | Unresolved: no natural Silt loop demonstrated | No evidence for this candidate |
| PI02 directed Silt launch | Yes | Yes | Yes: 11/11 focused groups, including rejection, interruption, exactly-once and reserve cases | Yes | Yes: existing input, target, route and trajectory owners are connected | Unresolved: no live browser launch was demonstrated | No |
| Near-world close interaction camera | Yes | Yes | Yes: covered by flow/near-world tests | Yes | Conditional: constructed only when the near-world experiment is enabled | Unresolved in a natural player session | No |
| Surface/flow attachment geometry and current | Yes | Yes | Yes: F1 Silt-flow suite, 22/22 | Yes | Conditional: CoreFlow is enabled by the flow experiment | Unresolved in human play | No |
| Silt-to-Vascular response | Yes | Yes: bounded signal/provenance path | Tests cover signal ownership and receipts | Yes | Connected owners exist | Signal response only; no material transfer, chemistry transfer, or progression credit established | No |
| Push/pull manipulation and blue-flow contact | Historical design/proposal evidence exists | Unresolved for the selected runtime | Unresolved | Unresolved | Unresolved | Unresolved | Unresolved; later isolated Wave 15 experiments are not proof |
| Controller grammar | Yes | Yes | Keyboard and standard-gamepad fixtures pass | Yes | Input owner is installed | Physical controller not detected in the browser; normal controller play unresolved | No |
| Regional progression, return, and Core work | Yes | Yes | CC01 controlled browser run passed 34 checks; related Core/Silt regressions passed | Yes | Controlled installed-system browser evidence exists | Natural route and human access remain unresolved | No new human acceptance |
| Core-dependent 3→6→12 behavior | Yes | Yes | Focused reserve/flow regressions passed | Yes | Conditional flow path exists | Not established through a human route | No |

This matrix does not attribute every historical Connection, Wave, AR, MF, or DD experiment to a runtime feature. In particular, FR01, PI01, and some AR05-W15 implementation lineage remain unresolved from the inspected evidence. Preserve those identities and records; do not infer integration from commit ancestry, documentation, or isolated test success.

## Verification completed

- Selected source commit: `2f90256a1047b748bf99f7aec39b70b2ed1aeffe`.
- Direct production-source comparison against DEV-04A `079fbff33ad6b5dc64d62089d70f97a28496889d`: identical `src/` tree.
- Two Vite builds of the selected source produced identical output manifests: 541 files, 5,536,183 bytes.
- Focused results carried forward from the selected source: PI02 directed launch 11/11; F1 Silt flow 22/22; CH01 24/24; CH02 11/11; CH03 29/29; B5 Grave/Core 7/7; B5 Flow reserve 9/9; held-motion 16/16; CC01 residual recovery 35/35.
- A controlled CC01 browser run passed 34 checks and ended at `CELL_SCAR_FLOW_FOLD_001`. This is installed-system evidence, not a human Silt-flow playthrough.
- Browser smoke reached Surface Wake with HTTP 200 and no page errors. A physical gamepad was not visible through the browser Gamepad API.
- A five-second WebM recorder preflight produced a valid file (10,557 bytes; SHA-256 `a15db8b65e41aeecdfa1d65f9a0e685318625abd5bfe965f914b4d27ee1510d5`). This proves recorder capability only; no human session was recorded.
- The execution shell used Node 24.14.0/npm 11.19.1, not the previously qualified Node 22/npm 10 toolchain. The build comparison does not claim exact qualified-environment reproduction.
- Historical validator blockers remain unchanged: the route validator imports missing `src/systems/GateSystem.js`; the HC-031W1 method-hash validator reports drift in `GatheringGroundAliveSystem.updateReactiveEncounters`, also on the preserved DEV-04A candidate.

No human comparative test, source change, production merge, push to a production branch, history rewrite, protected-ref change, dependency upgrade, archive migration, cleanup, or stash modification was performed.

## Player-facing behavior and remaining limits

For the intended Silt interaction, the porous nutrient packet is absorbed with the existing Absorb action (RT/right mouse). The native route then wakes a separate finite living-grain reservoir. An eligible surfaced grain is targeted and acquired with Stabilize held plus Interact (A/E); PI02 then holds Stabilize, charges Pulse, aims, and commits with A/E. The subsystem test uses production owners and input handling but a staged mounted scenario; it does not prove a natural route or a live accepted browser launch.

The launch receipt is an observed release, not evidence of impact, receiver delivery, material/chemistry transfer, or progression credit. These distinctions must remain explicit in future comparisons.

## Recommendation and next gate

Retain DEV-04A as the cumulative functional source candidate. Do not cherry-pick the same PI02 source again or merge later Wave 15 experiments wholesale. The specific unmet objective is live, ordinary-player access and verification—not missing cumulative source ancestry. Director should select a bounded next step: authorize a human diagnostic on the existing candidate, or identify a concrete reachable gameplay defect from existing evidence before authorizing a production change.

No comparative A/B human demonstration is claimed: the two compared production source trees are identical. A focused human session should be planned only after Director disposition, with actual video recording checked before handoff and debug-assisted evidence kept separate from natural progression.
