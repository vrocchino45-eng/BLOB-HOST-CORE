# FC03-I2-Q1 Director qualification report

**Disposition: Ready for Director review. Ordinary traversal and physical-controller acceptance remain open.**

The published playable candidate is `candidate/fc03-i2` at `a87895a60217bc83433b60f0d3cef5d567088fd3`, directly on FC03-I1 `7cfa2b7f9d92a148bf33719a2a6f30af28076d7c`. FC03-P2 `0daaa6ceb3538e26eb7179719c20907bf36e24b9` remains separate. Q1 used its own checkout and made no source, test, package, or build configuration changes. The documentation history starts at the exact candidate. [I2 handoff](../fc03-i2/DIRECTOR-REPORT.md) · [I2 manifest](../fc03-i2/INTEGRATION-MANIFEST.json)

## Ordinary route

| Check | Result |
| --- | --- |
| Normal URL, fresh browser profile | Surface Wake booted on both attempts. The runtime updated and saw ordinary keyboard actions. |
| Fixed forward plus repeated Pulse | Pulse reached the owner. The three earliest measured active-packet attempts were at 6.508, 6.782, and 4.963 units against a 3.4-unit read radius. Other attempts had no active packet or also missed range. |
| Bounded movement toward the packet | Some sampled positions came within range. At the actual sampled Pulse edge, the next packet’s distance was 8.352 units. The packet and player had moved between the steering observation and owner consumption. |
| Surface → Scar → Hub → Silt; Hub return | Unqualified. Both trials ended in Surface Wake before any safe result or Listening Fold invitation. No debug jump, completion seed, pose write, or route override was used. |

A read needs an active packet and a fresh, nonzero Pulse event at a distance of at most 3.4. Selection by the canonical targeting system does not enter this check. Reading establishes player authorship for that packet. The clean packet can reach Tender after the read or be absorbed within 1.2. Contaminated material can be purified by Stabilize in the progress window 0.28–0.76 within 1.75. A player-authored clean result sets `materialPassageOpen`; passive clean delivery alone does not. `SurfaceWakeLayeredInteractionSystem` observes that opening or the separate authenticated Host invitation, then owns the Listening Fold approach, fresh Pulse, held sustain, response and release sequence. [Material read and intervention](../../../src/opening/SurfaceWakeGameplaySystem.js#L452) · [Safe result](../../../src/opening/SurfaceWakeGameplaySystem.js#L648) · [Fold owner](../../../src/opening/SurfaceWakeLayeredInteractionSystem.js#L81) · [Authored values](../../../public/data/opening/surfaceWakeLivingCircuit_HC009C.json#L33)

The observed stall occurred at input position/timing. Missing owner registration and a failed target selection do not explain these recorded rejects. No gameplay regression was demonstrated. The comparison against FC01 `a629e15a22ca8899ca0f7bc4eb5f564e3e9b4c99` found identical opening owners, opening data, input mappings, and targeting paths. The adjacent boot/runtime differences route an optional development-only Silt pair setting. This was a source comparison and no matched FC01 browser replay was run. FC01's operator acceptance reported physical controller, recording, and export success. A raw matching FC01 Surface-to-Silt export was unavailable for replay.

Historical BOT1-D10A used ordinary visible-input search with short moves, view changes, and fresh Pulses. Its archived assisted runs report four accepted Fold completion runs across four profiles; that establishes that an earlier build crossed the Watcher and Fold gates with the right approach. The current automation's long frame intervals and steering/action delay limit its timing evidence. This leaves the ordinary end-to-end path for a focused physical-controller check. [Historical owner-backed acceptance](../../../BOT1D10A_RERUN/BOT1D10A_EVIDENCE.md) · [Historical golden input log](../../../BOT1D10A_RERUN/BOT1D10A_20261101T023854Z_run01_golden/RUN.json)

## Shift+T and material export

The registered Shift+T listener calls the existing observer's download method. Edge reported download starts on the original headless attempt, followed by cancellation. With a Windows-native download folder, a fresh profile, and the page focused, Edge reported completion and produced a real 52,753-byte parseable Surface JSON with one `telemetry.exported` event. Focus and the export handler were working. The changed download setup addressed the harness symptom; the exact original cancellation reason was not exposed.

Two separate browser fixture documents reused the existing mounted Silt assertions and owner implementations. The carry case and the authored Garden contact case each initialized one existing `SessionTelemetrySystem` for that case. The actual Shift+T path produced a completed download for each. The saved JSONs were then read from disk, parsed, and hashed. Fixture setup used staged Silt material and sampled authored contact where required. These runs qualify export content independently of ordinary traversal and physical controller use. [Export owner](../../../src/core/SessionTelemetrySystem.js#L3778) · [Mounted assertions](../../../scripts/testFC03SiltMaterialInteraction.mjs)

| Requested evidence | Saved witness |
| --- | --- |
| Identity, inventory, custody | `silt-grain-01`, generation 0; eight units in both final inventories; held custody and the release and reacquisition trail. |
| Acquisition and carry | Initial accepted acquisition, accepted held-material movement, and reacquisition. |
| Push and pull | Separate Pulse and Absorb applied components. Net held motion remains a distinct observation. |
| Charge, intended direction, and actual release | The directed `silt-trajectory` decision carries its charge and direction data; a distinct free-motion row witnesses native opposition. |
| Contact and retrieval | The Garden fixture contains accepted contact and both seat and extraction decisions for the same grain. |

The local raw files and the browser-event traces remain in the isolated evidence directory. Published outcome summaries, byte counts, and SHA-256 values are in [QUALIFICATION-EVIDENCE.json](QUALIFICATION-EVIDENCE.json).

## Regression status and next decision

- **Newly executed:** 8/8 focused FC03 interaction and authored Silt-entry checks, including mounted order/membership negatives, carrying, push/pull, directed release, native opposition, retrieval, inventory conservation, and receipt assertions. Authored entry is a separate qualification boundary.
- **Carried forward at the pinned I2 commit:** 221/221 maintained tests, 5/5 Hub static checks, production build PASS. Q1 did not rerun this full set because the candidate sources are identical. [I2 test evidence and checksums](../fc03-i2/TEST-RESULTS.md)
- **Open:** ordinary Surface Wake through Scar and Hub to Silt; return to Hub; player-facing controller feel and audio; ordinary full-session Silt download on the operator's browser. No human session was run. The [playtest sheet](PLAYTEST-SHEET.md) is ready for a Director-scheduled check.
- **Preservation:** no production merge or promotion. IN05 remains protected, IN06 isolated, M01 unqualified, V19 gated, Wave 16 unopened.
