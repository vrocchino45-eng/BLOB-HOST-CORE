# Calibrated energy ownership

**BLOCKED for calibrated material-to-material settlement.** Independent audit against exact IN05 `1d4e4c649723a10288dc18accd99a60cbaeb9d5a`. The observed native relationship is the experimental Core crown and the Silt Porosity Shelf receiver `silt_porosity_shelf_front`. Existing acceptance and billing checks qualify their respective normalized gameplay quantities.

| Quantity | Existing owner and scope |
| --- | --- |
| Operational reserve | `CoreRadialPerformanceSystem.settleFlowReserve` conditionally debits its reserve fraction. It uses the accepted normalized current, normalized resistance and a reserve-fraction rate over elapsed simulation time. Duplicate/stale delivery, zero current and rejected context do not debit. [Reserve settlement](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/1d4e4c649723a10288dc18accd99a60cbaeb9d5a/src/player/CoreRadialPerformanceSystem.js#L303) |
| Normalized Flow current | `CoreFlowSystem.update` owns demand, targeting, contact dwell and strain. `RegionalTerritoryExpansion.acceptFlow` validates one scoped receiver and owns accepted current. [Flow request](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/1d4e4c649723a10288dc18accd99a60cbaeb9d5a/src/player/CoreFlowSystem.js#L35) · [Accepted current](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/1d4e4c649723a10288dc18accd99a60cbaeb9d5a/src/world/RegionalTerritoryExpansion.js#L330) |
| Regional pressure | `acceptFlow` bounds immediate pressure from accepted current. This is a normalized Shelf witness. |
| Regional imprint | `acceptFlow` applies an elapsed-time and capacity-limited increment to regional site state. It is retained by that owner. |
| Physical quantity and energy | FL-I01/I02 define these in their isolated reference. No qualified native material ports, potential or conserved material energy quantity were found. |
| Calibrated transfer rate | Native delivery is reported as `acceptedCurrent01`. There is no admitted conversion to physical rate or units. Retain the 1.0 and 1.6 qF/Ts references in the lab. |
| Receiver allowance and losses | Native authored conductivity, resistance, capped pressure and remaining imprint capacity govern the Shelf. These do not establish a physical receiver allowance or a budget of physical losses. FL-I02 closes that account in its isolated fixture. |

The accepted archived Shelf step had current 0.1445037636, pressure 0.1011526345 and reserve debit 0.0000921833. The next step rejected alignment with current and debit both zero. Exact IN05 F1/B5/CH02 checks verify receiver ownership, geometry, stale/replayed delivery, blocked demand, imprint and reserve behavior. Preserve C2 provenance and the separation of custody, normalized gameplay and physical accounting. [Archived Shelf witness](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/d58f41788746920821262d10dd7a7d14ccd85d45/EVIDENCE/director/wave-15/v3/BOUNDARY-WITNESSES.json)

## Proposed one-source, one-receiver contract

1. Name one authoritative source and one authoritative receiver on two authenticated material IDs and generations. Independently qualify stable ports, direction, compatibility and owner-confirmed contact. Scope to one route, mount and ordered step with finite interval.
2. Declare source quantity and physical energy, source/receiver potential where the constitutive relation uses it, calibrated transfer rate, finite receiver allowance, and a comparable unit system. Bound the shared debit and any refused delivery by those exact capacities. The reference units qF/Ts remain lab-only until native calibration is proven.
3. Validate first, then settle accepted quantity and energy atomically in one existing owner boundary approved by the Director. One physically scoped settlement ID is consumed once. For the proposed one-path, no-storage fixture require **source debit = accepted receiver energy + declared loss** over the interval. Record nonnegative losses by the qualified path.
4. Require genuinely accepted delivery before source debit. Reject reversed or incompatible ports, stale identities or steps, disconnected contact, full receiver, insufficient source, wrong mount, nonfinite rates, and repeated settlement before any new debit. After disconnection, require a fresh witness with no catch-up or pressure/imprint conversion.
5. Preserve FL-I01/I02, F1/B5, CH02 and C2 during any later admission. A candidate receiver can reuse geometric validation patterns. The existing receiver and reserve writers retain their original responsibilities.

No calibrated native owner, unit conversion or authenticated material port pair is admitted at this point. Stop at that boundary. No generalized network, physical storage, chemistry or energy manager was implemented.
