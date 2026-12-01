# DD-01.4 — Component and assembly schedules (draft)
Scope: documentation only. Preserve DD-00 v0.6 schedule reservations, existing runtime identifiers and C-IF/C-P reservations. No new runtime identifiers, managers, mechanics or release.

## Identity and references
Use a stable documentation record ID distinct from runtime recipe/entity IDs, display labels, placement and revision. Proposed syntax CMP-<serial> and ASM-<serial>; reserve centrally after checking existing IDs. Do not assign production IDs in this draft. A schedule row references the canonical record rather than copying its properties. Distinguish component type from instance, assembly membership and persistent living identity. Membership changes do not automatically change identity. Record aliases and supersession without deleting history.

## Required record fields
Record ID, type/instance scope, revision, name, source path/revision, runtime alias, purpose, discipline owner, settlement owner, reviewer, geometry/frame, material/custody, mechanical/energy/chemical properties, operating envelope, interface IDs, parent assembly, dependencies, failure/recovery, presentation references, D status, Q status, evidence, release scope, open decisions. Properties must include units, conditions and provenance; use TBD for unknown, N/A with reason for inapplicable. No inferred zero, capacity or calibration. Reference MF equation IDs when available; reserve is not E* or mechanical work. Presentation does not confer authority.

## Assembly record
List member record IDs and revisions, quantities, endpoint interfaces, arrangement, boundary conditions, intended repeatable function, supply and regulation dependencies, failure/interruption/recovery, acceptance and regression tests. Connectivity alone does not establish closure or function. Separate material, energy and information paths. One accepted settlement per effect. No automatic capability unlock from membership.

## Schedule coordination
All 16 DD-REG-04 reservations retained in 09_SCHEDULE_REGISTER.csv. Lead disciplines are proposed documentation coordinators, not runtime owners. Cross-discipline references use canonical record IDs and pinned revisions. An equipment entry may reference an assembly, material, sound or capability record without redefining it.

## Acceptance
Check unique canonical IDs, valid references, exact source and revision, units/frames, owner and authority distinctions, explicit unknowns, interface endpoints and evidence scope. Reject orphan references, conflicting duplicate definitions, circular assembly containment and unapproved release. Preserve existing runtime and historical evidence. Delete/disable targets: none. Visual target: readable schedules; feel target: eventual legible functional relationships, not tested here. Next: DD-01.5 cross-references and revision control. DD-01.6 must qualify sample drawings and schedule validation.
