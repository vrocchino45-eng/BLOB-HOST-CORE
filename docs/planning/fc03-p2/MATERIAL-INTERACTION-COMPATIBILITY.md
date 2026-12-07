# FC03-P2 material interaction compatibility

This proposed additive change is for the isolated FC03-P2 candidate based on FC03-P e39dd39e38656528c0f40d1ff16fa4e0db2080e8. The owner remains SiltPressureRouteSystem and the shared reader remains frameState.siltPressureRoute.materialInteraction. The schema stays blob.silt.material-interaction.v1. Existing live fields, identifiers, receipts and export events retain their meanings.

## Material inventory

- An optional inventory field reports a snapshot of the route's existing MaterialIdentityLedger while a valid Silt step is active. It is null off-mount. Older candidates omit it.
- inventory.active distinguishes the woken living stock from registered dormant identities. inventory.totalQuantity and per-unit quantity are conserved Silt material units, with the existing eight-unit stock. The porous packet's separate chemistry reward stays outside this inventory.
- inventory.units enumerates only the identity ledger's records. Each row identifies unitId, generation, phase, custody, representation, historySequence and quantity. Generation and phase are null when a registered identity has no matching living-cycle entry. An unowned cycle entry does not add a row or quantity. A seated unit remains in environment custody. The owner's seat state supplies seated and its authored seat ID. Grip gives held state, independent of cursor selection. These are observations, not requests, receipts or new material.
- Render only with the current host, cell, mount, frame and substep from the existing step witness. On interruption or remount a prior snapshot is history. A snapshot cannot authenticate an action, eligible contact or settlement.

## Delivery and scope

The existing session export already carries the same materialInteraction snapshot. Consumers use existing acquisition, held-motion, release, contact, seat and extraction receipts for event attribution. There is no additional observer or event channel. Keep target intent separate from the actual effect recipient.

Braced contact and seating report the local relationship. Calibrated support, load-bearing attachment, fracture, and functional energy remain distinct owner domains. No Silt snapshot claims those states without authenticated owner evidence. Core reserve stays operational and separate from energy.

FC03-I1 should reconcile the route publication and telemetry overlap with FC03-C before a combined run. Read the new field as optional and preserve the candidate's controller and camera ownership. [Base contract](../fc03-p/MATERIAL-INTERACTION-CONTRACT.md)
