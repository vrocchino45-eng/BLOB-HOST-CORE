# FC04-B · Engineering-to-presentation contract RC2

**Foundation** FC03-I2 a87895a60217bc83433b60f0d3cef5d567088fd3. **Mode** Feel / Convergence. RC1 reserved ownership before engineering work. RC2 records the implemented trial for parallel FC04-C. Candidate control choices require Director reconciliation before production admission.

| Source | Shared read | Meaning |
| --- | --- | --- |
| InputSystem | input.interactionControl | Profile, context, menu family request, input suspension, candidate selection/clear edge, aim demand and cancellation. Input intent is never a material result. Existing Status Page owns actual open/closed state. |
| TargetingSystem | targeting.interactionSelection, targeting.interactionAim | Deliberate selected ID, sequence and current availability, separate from ambient attention. An independently controlled aim unit vector is world-space, scoped to held identity/generation and current Host/cell/mount/frame/substep. Aim is an impulse direction. Neither its line nor a selected ID predicts impact. |
| Active route material owner | frameState.interactionMaterial | Read-only reference to the same authoritative material snapshot published by the route. Silt retains blob.silt.material-interaction.v1 and its existing path. Generic consumers read eligibility, selected/held identity, existing charge/readiness, action attempts, accepted motion, receipts, outcome and recovery. Inactive or stale mount reads are unavailable. |
| Existing performance, environment, receiver and ledger owners | corePerformance, coreEngine, coreFlow, current regional state and hostConnections | Reserve, phases, world condition, accepted result and retained consequences have distinct authority. Normalized Flow and operational reserve convey no calibrated energy. |
| Existing session observer | Existing event stream and material/targeting observations | Preserve authenticated physical outcomes, actual recipient, timestamp and ordered step. UI observation creates no receipt or mutation. |

## Trial intent and handoff

- LS uses base camera forward and lateral movement, with pitch; RS controls camera outside aim. RB with custody steers the independent direction, and releasing the stick or shoulder retains direction for a sequential X charge/release. LB deliberately selects. Core Work/depth, real support, traversal and scoped Flow retain their owners. Unarmed ordinary X remains Pulse. A rejected or interrupted aim-owned X edge may not fall through.
- D-pad requests the Host, Core, View or Relationships family. The existing Status context supplies a single modal open/close and navigation path. FC04-C owns menu and HUD rendering. FC04-B may adapt existing input and publish requests; shared UI files need explicit coordination before edits. Up requests Host, Down Core, Left View, and Right Relationships. View then A requests Near/Far through the existing camera sequence. Core then A reuses quick authored focus/inspection. Exact family content and visual focus remain pending in FC04-C. Keyboard equivalents use WASD/viewport pitch, U select, H with IJKL aim, Tab and arrows for Status, and N for Near/Far.
- The route projects no launch/impact success without current owner receipts. At release the stored grain velocity still combines with the intended impulse and is capped; contact/current can change realized motion. Keep ID/generation and mount keys in all visual receipts. Positions and velocity remain route-local where identified by the route; only a real pose transform can yield world values.
- Act I supplies ordinary World/Hub lifecycle and the live organic consumer. II–IV can consume the same action and result semantics through authored environments. A legitimate primitive Act V mount, content and return require joint FC04-C/runtime integration. No fake Act V or separate solver is brought in by RC2.

[FC04-A shared HUD](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/e47a6fcdaff9c70da5b7a02e8df9af0429675c79/docs/planning/fc04-a/SHARED-HUD-INTERFACE.md) · [Copilot FC04-V1 reconciliation](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/c0d76916c49281b8064f3ac76fe6ab18419b914a/docs/planning/fc04-v1/FC04-A-RECONCILIATION.md)

## Consumer rules

- Render `interactionSelection.selectedId` and `available` as deliberate selection state. Candidate-only and retained ambient attention are separate states. Canonical proof comes from TargetingSystem. The route's `selection.held` with `unitId` and `generation` proves custody.
- Render a current normalized `interactionAim.direction` only while its Host, cell, mount, held identity and step match. `steering` describes control of the vector; shoulder release can leave a valid aim. The route consumes the same fresh vector after transforming it into local space.
- Render the live directed charge and readiness from `interactionMaterial.intent`. The input's generic Pulse hold is false for an aim-owned charge. For release/impact cues, read accepted material decision, launch and contact receipts. A free-space launch has a null immediate recipient. A release direction is distinct from release velocity, which includes native motion and limits.
- A consumer uses existing `corePerformance` and regional publications for configuration and physical consequences. The Silt snapshot stays the same data object on both paths. `SessionTelemetrySystem.exportSession().developerTruth.interactionControl` adds the existing profile/context, selection and aim read; prior event streams and the normal export mechanism are retained.
- Only the active material owner may publish custody, accepted displacement, immediate changes or retained consequences. No consumer may infer delivery or fabricate an impact from charge, connection visuals or a trigger press.

See the [controller and ownership register](CONTROLLER-AND-OWNERSHIP.md), [five-act handoff](FIVE-ACT-RUNTIME.md), and [Director report](DIRECTOR-REPORT.md).
