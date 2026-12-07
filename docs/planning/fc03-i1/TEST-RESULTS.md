# FC03-I1 qualification results

Node v24.14.0, existing FC02 dependencies through a local junction. No
dependency installation or upgrade. Combined TAP run: 219 passed, 0 failed,
0 skipped; elapsed 1,932,115 ms under a heavily shared workstation.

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
  scripts\testBOT1D11DAuthoredContactBootstrap.mjs
node scripts\checkC63HubRouteAccess.mjs
```

Static Hub contract: 5 assertions passed. The combined run includes FC03-C
equivalent sensory cases reconciled to FC03-P's sole observer; it does not
reintroduce FC03-C's separate observer. The TAP log's SHA-256 is
`ef69ef31cc68f129de6c9a8f299b8346fee86d12c8916228b5becf88b35c8c8f`.
It remains in the local session evidence, not in this candidate commit.
`npm run build` passed in 11m 13s; Vite reported its large-chunk warning.
See the [Director report](DIRECTOR-REPORT.md) for staging and acceptance
limitations.
