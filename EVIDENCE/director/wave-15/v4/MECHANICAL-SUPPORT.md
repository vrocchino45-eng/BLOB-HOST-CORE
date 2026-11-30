# Native Silt support boundary

**BLOCKED at ownership.** Exact IN05 `1d4e4c649723a10288dc18accd99a60cbaeb9d5a`. The scope is one authored boundary and existing mounted contact/impact tests. PI07 supplies the retained laboratory force and work reference. Native support cases and structural closure were deferred.

## Authored boundary and existing ownership

The route recipe declares `SILT_ENTRY_SEDIMENT_SHELF_D11B` with `stop-inward`, local center `[-0.18, -0.75, -2.65]` and radii `[1.35, 0.24, 0.95]`. `SiltPressureRouteSystem.createHCCrawlableSurfaces` instantiates this ellipsoid, and `advanceSiltTrajectories` supplies ordered free material steps under environmental custody. `SiltTrajectoryMemory.advance` checks release scope, substep and mount. `sweepIngress` solves first intersection and outward normal. `resolveFreeContact` removes inward velocity and publishes the contact only on the ingress edge. [Recipe](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/1d4e4c649723a10288dc18accd99a60cbaeb9d5a/public/data/routes/siltPressureRouteCircuit_HC012A.json#L426) · [Route authoring](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/1d4e4c649723a10288dc18accd99a60cbaeb9d5a/src/routes/SiltPressureRouteSystem.js#L1202) · [Route step](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/1d4e4c649723a10288dc18accd99a60cbaeb9d5a/src/routes/SiltPressureRouteSystem.js#L1971) · [Ingress and response](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/1d4e4c649723a10288dc18accd99a60cbaeb9d5a/src/contact/SiltTrajectoryMemory.js#L124)

| Relationship | Existing owner and effect |
| --- | --- |
| Contact | The scoped released specimen and authored boundary feed the swept ingress. The ellipsoid normal can vary with contact position. |
| Impact impulse | `SiltPairMomentum.resolveSiltPairImpact` settles one finite pair impulse with momentum and energy checks. `SiltTrajectoryMemory.advancePair` coordinates incoming and residual travel. Impulse history supplies the prior event's provenance. [Pair authority](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/1d4e4c649723a10288dc18accd99a60cbaeb9d5a/src/contact/SiltTrajectoryMemory.js#L194) · [Impulse solver](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/1d4e4c649723a10288dc18accd99a60cbaeb9d5a/src/contact/SiltPairMomentum.js#L71) |
| Sustained reaction | No admitted source publishes applied load and an independently observed normal reaction for continuing specimen contact. The existing `touching` latch deduplicates ingress. |
| Friction | PI06 uses an impact friction cap proportional to the paired impulse. PI07 uses an isolated preload and reaction with a free tangent. A tangent-preserving stop-inward response supplies no sustained friction coefficient or load. |
| Grip | `SiltGripAuthority` owns one temporary kinematic hold. `MaterialIdentityLedger.transfer` owns custody. [Grip](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/1d4e4c649723a10288dc18accd99a60cbaeb9d5a/src/contact/SiltGripAuthority.js#L10) · [Custody](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/1d4e4c649723a10288dc18accd99a60cbaeb9d5a/src/ecology/MaterialIdentityLedger.js#L18) |
| Attachment | `SiltPlateSeat` publishes `physicsAttachment:false`. Player suction belongs to `PlayerMovementController` and applies to the Core. [Seat](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/1d4e4c649723a10288dc18accd99a60cbaeb9d5a/src/contact/SiltPlateSeat.js#L63) · [Core suction](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/1d4e4c649723a10288dc18accd99a60cbaeb9d5a/src/player/PlayerMovementController.js#L985) |
| Structural support | No admitted native route constraint or support-work authority was found. The available surfaces establish geometry and bounded contact behavior. |

## Required witness

| Requirement | Result at this boundary |
| --- | --- |
| 1 Authenticated identity/generation | PASS for the mounted PI03 ingress. Release and delivered subject agree. |
| 2 Authored boundary | PASS. The issued receiver is the entry sediment shelf. |
| 3 Valid normal | PASS for ingress. The reported normal matches the outward ellipsoid gradient and the incoming velocity projection is inward. |
| 4 Measured applied load | BLOCKED. No declared or independently measured load on a supported specimen. |
| 5 Independently measured reaction | BLOCKED. The receiver reports inward speed removed. A velocity projection or penetration correction supplies no independent reaction. |
| 6 Defined interval and units | PASS for ordered native contact provenance. BLOCKED for a support settlement duration and force units. |
| 7 Signed displacement and work | BLOCKED. There is no support-specific accepted displacement paired with measured force and external/support work. |
| 8 Two consecutive support intervals | BLOCKED. Zero qualified sustained intervals. |
| 9 Interruption and release | PASS for existing grip, off-route pause and release checks. DEFERRED for a persistent support relationship. |
| 10 Duplicate settlement | PASS for existing ingress, pair, and release identity checks. DEFERRED for a sustained settlement. |

The mounted PI03 test with canonical Porosity Shelf targeting still delivered to the entry sediment shelf. Core Flow produced no accepted delivery during the witnessed contact. Q stayed eight, and contact preserved the exact receipt, chemistry, progression, seat and imprint state asserted by the test. The numeric record covers the admitted observation, including the distinction between intent and recipient. [Native witness](NATIVE-CONTACT-WITNESS.json)

## Negative evidence

| Required case | Existing verified boundary | Proposed support acceptance |
| --- | --- | --- |
| Unsupported contact | PI03 near miss and PI04 near miss, overlap and unrelated identity controls emit no qualified ingress or pair result. | Reject sessions without current authored support, finite bounded gap and contact normal. |
| Stale identity | PI03 rejects generation mismatch for contact. PI04 rejects wrong generation, Host, cell or invalid step. | Require the live release identity and generation in both consecutive intervals. |
| Invalid support direction | PI03 preserves tangent and takes an outward ellipsoid normal. PI07 verifies its own declared-normal contract. | Reject reversed, nonfinite or nonunit offered normals before accepting load. Geometry alone cannot supply a sustained force. |
| Mount mismatch | PI03 and PI04 scope release validation. PI07 independently rejects wrong support epoch and mount. | Do not let a prior interval or release witness settle in a different mount. |
| Interruption | PI03 verifies no off-route scene advancement for the released grain and same-identity reread on remount. | Retire the active interval relationship once on loss, grip/seat conflict or route exit. No work or catch-up after closure. |
| Duplicate settlement | Existing PI03/04 catch-up and latch tests preserve one admitted event. PI07 rejects duplicate lab settlements. | Consume one authoritatively admitted witness per route/identity/step key. A repeat leaves all state and credits unchanged. |

The negative support cases are prerequisites for a future qualification, not results from an absent native support writer. The existing source owners and their updates, custody and progression policies remain the authority.

## Smallest proposed contract

Use one declared authored patch and one currently released environmental specimen. A legitimate existing force source and an independently observable reaction must be named before any writer is proposed. Keep the native frame/substep/microstep, Host/cell/mount and specimen/release identity. Publish the current gap, outward normal and allowed tangent. Pair signed applied load and support reaction in Mr·Lw/Ts² with the actual interval in Ts and measured displacement in Lw. Reconcile work in Mr·Lw²/Ts², including change in motion and declared losses, across at least two consecutive valid intervals. For a fixed support, report support displacement and its work explicitly. Preserve the previous impact as a separate event with its own units. Reject stale, interrupted, duplicate or unsupported intervals before changing any state. Route and trajectory ownership, the force source, the independent reaction observation and feasible measurements require Director approval before any implementation.

[Prior native boundary reconciliation](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/d58f41788746920821262d10dd7a7d14ccd85d45/EVIDENCE/director/wave-15/v3/NATIVE-FOUNDATION.md) · [Proposed next pass](NEXT-BOUNDED-PASS.md)
