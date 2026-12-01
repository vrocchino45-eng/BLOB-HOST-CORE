# E01 · Energy accounting and profiling restart

**Disposition** — Existing energy suites passed. Geometry-disconnection, multi-receiver and representative GPU headroom remain gated.

**Mode and milestone** — Reproduce the qualified local energy budgets and their separation from gameplay reserve. Base runtime IN05. Exact energy candidate `98e5f416ec057128fd9ce7cd81277c2bd7f36a58` on FL-I02 v12. Existing reference lab pinned to `482570e03bbd50341e61552e4dbcf23065bbeb9d`. No changed runtime, constants or physical calibration.

| Evidence | Result |
| --- | --- |
| Native and previous admissions | Fresh **17/17 PASS** from combined `testW15NativeFunctionalReceiver.mjs` (4) and `testFLI02NativeEnergySettlement.mjs` (13) with registered frozen receiver spec. |
| Independent lab | Fresh **16/16 PASS** from `regulator.test.mjs`. 77-interval byte-for-byte trace SHA-256 `7015305fa65c4376643842307ced767497ee0904dd9c02c0e13bab20909a37d6`. |
| Fixed native budgets | Four charges accepted 0.100 E*. Eight 12.5 ms intervals measured 0.100 E* downstream during upstream interlock outage, with zero from the matched direct control during outage. Separate campaign reached 0.200 E*; an additional charge was rejected at full while incoming budget remained. |
| Accounting | Input debit = accepted + transmission losses. Receiver stock + independently metered output + modeled internal loss reconcile the accepted input. Distinct fixture identities, issuer/recipient versions, duplicate rejection, stale mount handling, recovery and allowance preservation are scoped to the pinned pair. Exact independent meters are in the archived v18 trace and fresh output. |
| Geometry and conversion | Output validation still uses the input geometry witness. Supply interlock outage preserves geometry. Physical input-path removal and autonomous useful work remain unqualified. Production pressure/reserve are independent normalized quantities. There is no calibrated conversion among E*, mechanical work, Q or reserve. |
| Profiling | Recovered MF-01 Surface-only SwiftShader observations and PF11 baseline inconclusive status. The cold hardware-mode IN05 attempt hit the existing 60-second navigation timeout. A warm-cache retry at the same bound reached Surface on NVIDIA GTX 1070 Ti / D3D11, 960×540, no page errors. Separate browser RAF p50/p95/p99 was 83.4/183.4/249.9 ms neutral (236 samples) and 100.0/150.0/216.7 ms under ordinary WASD (277 samples). This is a limited hardware-backed observation, with no representative multi-region headroom claim. |

[MF-01 equations](../../references/mf01/EQUATIONS.md) · [Fresh tests and metrics](../VERIFICATION.json) · [Published native receiver evidence](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/tree/a9e2727588a53e904f72d99e4b3bf7bd2ef4e5a8/EVIDENCE/director/wave-15/v18/fl-i02)

**Visual and feel target** — Preserve truthful Shelf feedback during delivery, rejection and recovery. Current references grant no player-constructed function. **Keep** independently owned shelf inventory, sink and separate operating reserve. **Quarantine** the test pair and follow-on capacity assumptions. No delete or disable candidate.

**Next** — Keep the two receiver gates separate. Propose a separately approved controlled geometry-disconnection comparison and GPU readiness attribution under the existing limits before wider tests. Defer multi-receiver arbitration, mechanical conversion and generalized energy ownership.
