# FC03-P material interaction contract v1

Consumer handoff for Copilot. The physical candidate starts from FC02 at 83daf977d77f8496f9c6078eca5fb9941988d855. The boundary below is versioned so the sensory layer can read simulation outcomes. Individual experimental capabilities still require their own qualification.

## Live route publication

Read **frameState.siltPressureRoute.materialInteraction**. This is a route-local read model with schema **blob.silt.material-interaction.v1**.

| Field | Source and meaning |
| --- | --- |
| active, step | Current Silt mount. Step holds hostId, cellId, mountSequence, mountCount, frame and substep. Null step is ineligible for live effects. |
| selection | Material aiming, candidate identity and held identity. Material identity contains unitId, generation, phase, custody and quantity when the owner has them. Acquisition availability and rejection describe the grip decision, independently of canonical Flow targeting. |
| intent | Normalized Stabilize, Pulse/Absorb held state, valid charge and current direction in route-local axes, as supplied by existing input and targeting owners. `chargeProgress01` exposes fresh matching held-grain charge before launch authorization; `charge01` remains valid charge. These are requests, not physical outcomes. |
| heldMotion | Latest fresh accepted held-grain motion for the current step. Existing Pulse and Absorb component displacements stay separate from the observed net displacement. Motion uses route units and simulation seconds. No Newtonian force is implied by a kinematic tether. |
| freeMotion | Last accepted free-motion witness by unit for this step. Starting and ending position, velocity, native environmental velocity change, and any actual rejected inward component are read from the trajectory owner. Native spring and drag are scripted regional mechanics in route units. |
| contact, placement | Existing Silt held-contact and seating state. Prior contact decisions live in events. The grip/seat and material-identity owners retain their current authority and lifetimes. |
| authority | Existing active route Core performance or receiver information can be read from corePerformance, coreFlow and siltFlowReserveSettlement directly. Current receiver outcomes require matching step identity. Silt grain contact does not create a Flow receipt. |

A known but rejected action can have identity with no accepted displacement or receipt. A free grain still exists when no motion successfully reaches a receiver. A historical event never establishes a live glow or contact. Free-motion quantities use local Lw and Lw/s. The analytical PI04 opt-in has its original calibrated model units. Null or absent measurements mean unavailable. Model kinetic loss is not transferable energy or Core reserve.

## Outcomes and telemetry

The existing Silt route decision, trajectory and contact owners are authoritative. The read model exposes bounded receipt arrays in **receipts.decisions**, **receipts.contacts** and **receipts.pairs**. Consumers deduplicate decisions by sequence and contacts by the source receipt ID. A launch uses its intended target and direction; actual effect recipients come from verified impact receipts. Placement and retrieval come from the existing seat and grip owners.

The normal Shift+T JSON export exposes these outcomes as **silt.material.interaction** events with the **developer.interaction** payload and a developerTruth.siltMaterialInteraction readout. Held, contact and pair observations must retain source identifiers. A **trace-gap** event discloses missing sequence ranges in decisions, attempts, held or free histories; contacts and pairs have no global overflow counter, so unobserved gaps in those histories cannot be reconstructed. Telemetry has no gameplay authority. Continuous live state is separate from discrete observed events.

## Preserved boundaries

Near/Far, input mappings, Core Work, region progress and return, chemistry, Core grammar and audio stay with existing owners. Ordinary mechanics remain separate from the PI04 two-grain development opt-in. FL-I02 lab energy commissioning, persistent attachment, structural closure, and Wave 15 V19 remain separately gated. No replacement simulation or hand-authored success event is required by this contract.
The implementation also exposes bounded receipts.held and receipts.attempts histories. They cover accepted held motion and grip or launch decisions that may occur between rendered frames. These arrays have their own monotonically increasing sequence values. Bounded receipts.free retains first free travel and first native opposition per release without per-frame telemetry flooding. The selected material also exposes its existing originRegion and composition. Mount entry clears transient acquisition state and retained receipts keep their original step identity.
