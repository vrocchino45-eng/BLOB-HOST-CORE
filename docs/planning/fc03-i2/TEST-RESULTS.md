# FC03-I2 qualification results

Node v24.14.0; existing shared `node_modules` junction; no dependency install
or upgrade.

## Maintained regressions

The complete maintained I1 command was rerun with the P2 authored-entry test
added:

```powershell
node --test --test-concurrency=2 --test-reporter=tap `
  scripts\testRuntimeFeatureOptions.mjs scripts\testF1SiltFlow.mjs `
  scripts\testB5FlowReserveSettlement.mjs scripts\testPI02DirectedSiltLaunch.mjs `
  scripts\testSiltHeldMotionReporting.mjs scripts\testPI03FreeMaterialContact.mjs `
  scripts\testFC03SiltMaterialInteraction.mjs scripts\testPI04SiltPairMomentum.mjs `
  scripts\testC63RouteReadiness.mjs scripts\testT1ReturnReadout.mjs `
  scripts\testCH01VascularRecovery.mjs scripts\testCH02SiltShelfConsequence.mjs `
  scripts\testCH03GraveRecoilSettling.mjs scripts\testWave1TargetLifecycle.mjs `
  scripts\testC2ContextualLabels.mjs scripts\testC2CascadeVisuals.mjs `
  scripts\testLocalSiltSeepExchange.mjs scripts\testLocalSiltEcologicalResistance.mjs `
  scripts\testBOT1D11DAuthoredContactBootstrap.mjs `
  scripts\testFC03P2MountedSiltEntry.mjs
node scripts\checkC63HubRouteAccess.mjs
```

Results: **221 passed, 0 failed, 0 skipped** in 100.094 seconds. TAP log
SHA-256: `a3831975cb072a8069ecd3dd4de2cffb039c05e36ba17355ce0bf7d9ca7fdebc`.
The static Hub contract passed **5/5**; log SHA-256:
`d4d0db677877102a84a343bdf78e598556fe100c1d6deaff8d39cfc1efa12125`.

The focused Silt material suite and pinned P2 authored-entry test also passed
independently (8/8 and 2/2). The authored-entry trace started at the existing
Silt mount, used ordinary controller inputs, made no post-entry pose writes,
and conserved eight units. It is not evidence of full ordinary traversal.

## Build

`node node_modules/vite/bin/vite.js build` passed in 52.34 seconds; Vite
transformed 184 modules. The existing main-chunk size advisory remains. Build
log SHA-256: `a1dc42ac8d4c3ef8346a2684dd654a5b44f265bc4cc990d8244f4a4e3b7609a7`.

## Normal startup and route attempt

The no-query preview loaded at `http://127.0.0.1:4174/` and displayed Surface
Wake. Port 4173 was occupied by another process and was left untouched.

Normal keyboard Pulse and forward movement did not advance beyond Surface Wake.
The captured objective stayed at “Pulse the moving matter so the Watcher can
identify it”; Tender reached 0%, contact remained brushing/attached, and the
fold display remained “no gate / not ready.” Scar, Hub and Silt were not
reached. No debug warp, spawn or pose write was used.

## Telemetry export

The interaction test verifies `exportSession()` contains the route inventory
and that each projection row agrees with the existing identity ledger. A
browser Shift+T attempt emitted no observable download event. No saved JSON
file was verified, and the required full material lifecycle in an actual file
remains unqualified.

## Historical boundaries

The known HC031C1 audio-checksum validator failure was not rerun or changed in
this pass; P2 previously reproduced it on the exact FC03-P baseline and
confirmed the committed audio blob was identical. No validator threshold or
historical gate was weakened. Recording-overhead comparison was not repeated;
the prior I1 comparison was inconclusive.
