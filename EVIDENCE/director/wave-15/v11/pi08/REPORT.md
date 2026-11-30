# PI08 synchronized contact diagnosis

**Both 122-sample blockers reproduced. Dual support remains blocked.** Clean local diagnostic commit `97f1fdd92867f580909584f640d9326d762bef35` is based on exact PI08 v10 `6e80b570bf8318247910154c137e77b22b607f5c`. Only `scripts/testPI08NativeAttachment.mjs` changed. Its observer reads the native trajectory records before and after each step. The v10 launches, ingresses and receipt and Q8 checks are preserved. [Diagnostic protocol](DIAGNOSTIC-PROTOCOL.json) · [Original gate](../../v10/pi08/NATIVE-GATE.json)

| Launch order | Earlier geometric window | Later geometric window | Interval between sampled windows | Simultaneous |
| --- | --- | --- | ---: | ---: |
| 01 → 02 | Frames 698–705, eligible step sum 0.13333 Ts | Frames 1293–1316, eligible step sum 0.30000 Ts | 9.73750 Ts | 0 of 122 |
| 02 → 01 | Frames 1026–1052, eligible step sum 0.45000 Ts | Frames 1525–1545, eligible step sum 0.26250 Ts | 7.80417 Ts | 0 of 122 |

The durations sum steps whose accepted end pose passes the v10 geometric envelope. They are sampled geometric windows, with entry and exit brackets, and carry no continuing support settlement. Actual ingress receipts are discrete and retained separately. The replays use existing grip/release and bounded scripted Core carry. [Measured windows](CONTACT-WINDOWS.json)

**Temporal failure with geometric separation.** Both grains individually reach the real authored boundary. The earlier grain has left the patch during every shared release sample. Its local normal ray has no admissible root, and its center-ray distance to the ellipsoid lies between 9.55–11.36 Lw or 11.59–12.25 Lw, depending on order. The center-ray measure is diagnostic only. The later grain has a valid geometric window and separately observed before-ingress, out-of-gap and out-of-patch reasons. This establishes the blocker for the two prescribed orders.

**Independent authority blocker.** The inherited support router has one pending request and a grain-01-only dispatch and cursor. Both replays had support disabled and produced zero support settlements. None of the geometry observations is a rejected dual solver step. The revised launch and dual trial were conditional on existing dual authority, so no revised launch configuration was frozen or run. The original 12.5 ms, 50 ms, 0.995 normal sweep and mechanical tolerance gates remain unchanged. [Exact authority and smallest proposed amendment](OWNERSHIP.md)

The gzip JSON contains both endpoints on the same Host/cell/mount/frame/substep with before/after native positions and velocities, gaps, local normal and tangent quantities, release provenance, individual eligibility reasons and actual support state. [Full synchronized trace](SYNCHRONIZED-TRACE.json.gz) · [File manifest](CANDIDATE-MANIFEST.json) · [Fresh regressions](REGRESSIONS.json)