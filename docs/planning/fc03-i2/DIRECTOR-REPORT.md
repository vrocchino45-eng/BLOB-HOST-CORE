# FC03-I2: combined integration and human-playtest preparation

**Status:** isolated candidate for Director review. Not a production promotion,
Wave 15 closure, or human-playtest approval.

## Pinned foundation and scope

- FC03-I1: `7cfa2b7f9d92a148bf33719a2a6f30af28076d7c`
- FC03-P2: `0daaa6ceb3538e26eb7179719c20907bf36e24b9`
- FC03-P2 implementation: `1c3bfaee3e75d7976455d0e684fcd1977560a2ad`
- FC03-P2 line-ending preservation: `0417f5610c1d38e25e208c407fab8fcf7666d060`
- FC03-P common foundation: `e39dd39e38656528c0f40d1ff16fa4e0db2080e8`
- FC02 common ancestor: `83daf977d77f8496f9c6078eca5fb9941988d855`

This candidate starts at the exact I1 commit and selectively adds P2's
read-only, current-step inventory projection and authored-entry qualification.
I1's sensory cues, accepted mappings, route behavior, audio, telemetry observer,
movement, camera independence, chemistry and progression remain the foundation.
No gameplay, inventory, energy, material, route or telemetry writer was added.

## Integration decisions

`SiltPressureRouteSystem` captures the identity ledger snapshot once and
projects its records into the existing
`frameState.siltPressureRoute.materialInteraction` publication under
`blob.silt.material-interaction.v1`. Inventory is non-null only for a valid
current Silt step. It carries the existing ledger identity, generation and
phase only where a matching live-cycle unit exists, custody, representation,
history sequence, quantity, held state and seat state. Orphan living-cycle
entries cannot create inventory records. The same captured identity snapshot
continues to feed the existing route readout.

The I1 material observer remains the sole telemetry observer. It consumes the
same publication and exports its inventory alongside the existing interaction,
receipt, charge, release and contact evidence. No second observer, event stream,
inventory owner or physics owner was introduced. Existing receipt provenance
and trace-gap disclosure remain unchanged.

## Qualification

- **Maintained regressions:** 221/221 passed, 0 failed, 0 skipped.
- **Hub static contract:** 5/5 assertions passed. This is not a live Hub-return
  traversal.
- **Production build:** passed; 184 modules transformed. Vite emitted the
  existing large-chunk advisory.
- **Mounted authored-Silt entry:** P2's preserved test passed against the
  integrated source. It reached the first rib and appetite route, acquired,
  carried, pushed/pulled, charged, released against native opposition, and
  retrieved the same grain. Total material remained eight units and the
  observation-only Host receipt stayed distinct. The fixture starts mounted
  at Silt; it is not Surface-to-Silt traversal evidence.
- **Inventory parity:** focused cases verify ledger identity, custody,
  quantity, history sequence, generation when owned, held/seat state, off-step
  null behavior, telemetry serialization and eight-unit conservation.

Full commands, log digests and qualification boundaries are in
[test results](TEST-RESULTS.md).

## Ordinary startup and traversal attempt

The production build was served at
`http://127.0.0.1:4174/` with **no query flags**. The app loaded the normal
Surface Wake view. Port 4173 was already occupied, so the isolated preview used
4174 without stopping or changing the other process.

A short automated, normal-keyboard attempt began at Surface Wake. The visible
objective remained “Pulse the moving matter so the Watcher can identify it.”
After ordinary Pulse and forward-movement inputs, the view still showed
“matter moving,” “Contact brushing/attached,” Tender at 0%, and “TISSUE SHIFT —
no gate / The host tissue is not ready to fold. 0%.” It did not reach Scar, Hub,
or Silt. The captured status corresponds to unread matter in
`SurfaceWakeGameplaySystem`; that owner declares `materialPassageOpen` as the
fold requirement and describes the read → intervention → safe result chain.
The browser capture did not establish which individual causal condition failed,
so no stronger attribution is claimed. No debug jump, spawn, post-entry pose
write, or route warp was used.

The separate P2 authored-entry test remains valid fixture evidence only. Normal
route access from Surface Wake is still an acceptance blocker.

## Telemetry and human readiness

The maintained material test confirms that `SessionTelemetrySystem.exportSession()`
contains the authoritative inventory readout and its custody/identity parity.
However, Shift+T in the normal browser preview produced no observable download
event, so an actual saved JSON file and its complete material lifecycle have
**not** been verified. This requirement remains open; in-memory serialization
is not a substitute for a saved-file check.

No human test or recording was initiated. Physical-controller recognition,
rendered Near/Far readability, listening-level acceptance, actual recording,
and player comprehension remain unverified. Human-test readiness is **not
approved** until normal route access and saved telemetry export are qualified
and the Director authorizes the test.

## Remaining Wave 15 dependencies and protected gates

- Prove ordinary Surface Wake → Scar → Hub → Silt access using normal input,
  then qualify Hub return. Keep mounted-entry results separately labeled.
- Verify a real Shift+T download and inspect the saved JSON for authoritative
  interaction, inventory/custody, charge, release, contact and retrieval.
- Obtain physical-controller and human visual/audio acceptance after Director
  approval. Do not infer this from synthetic tests.
- Keep persistent attachment, generalized fracture/material settlement,
  production calibrated energy, M01 and V19 separately gated.
- Preserve IN05 as protected and IN06 as isolated. Wave 16 remains unopened.
- No gameplay redesign, dependency modernization, pruning, historical deletion,
  production merge or candidate promotion is included.

See the [integration manifest](INTEGRATION-MANIFEST.json),
[changed-file register](CHANGED-FILES.md), and
[player test sheet](PLAYTEST-SHEET.md).
