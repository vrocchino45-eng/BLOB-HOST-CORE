# Wave 15 v7 native mechanical support

**Verdict** · Implemented in an isolated three-file candidate. Native sustained support is blocked at the first interval. The frozen 25 ms protocol permits a normal sweep with cosine at least 0.995. The matched mounted attempt measured 0.9927299101697695 and rejected settlement. Load, tolerance and native drive remain as frozen.

- [Director authorization](DIRECTOR-AUTHORIZATION.json) · [IN06 isolated admission](IN06-ISOLATED-ADMISSION.json)
- [Frozen calibration](CALIBRATION.json) · [Candidate manifest](CANDIDATE-MANIFEST.json) · [Exact patch](CANDIDATE.patch)
- [Mounted ingress, supported rejection and accepted free-load trace](SETTLEMENT.json) · [Ten pinned negative results](NEGATIVE-CASES.json)
- [107 regression passes](REGRESSIONS.json) · [Pinned browser replay](BROWSER.json) · [Fresh production build](BUILD.json)
- [PI08 readiness](PI08-READINESS.json) · [Evidence index](index.json)

The accepted free control used the authenticated ingress and identical initial motion, and advanced under the calibrated load for one interval. Zero sustained intervals qualified. Seven negative tests passed and three failed at the shared support precondition. The isolated implementation and failed qualification remain available for Director review. M01 remains unqualified and Wave 16 remains unopened.