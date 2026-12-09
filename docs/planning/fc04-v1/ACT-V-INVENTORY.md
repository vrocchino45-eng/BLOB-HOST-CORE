# FC04-V1 — Act V implementation inventory

## Confirmed historical source

| Source | Status | Relevance |
|---|---|---|
| AR-05 Act V amendment `5d570f57d679790fd245ebfec5d351f7b372f724` | Historical branch; exact Act V continuation proposal | Five-act journey, primitive stages, three continuity choices and Mirror direction |
| V04-W08 | Direct user design provenance; mechanics unresolved | Three doors, dot→line→circle→triangle→square, arcade-like expressions |
| V04-W09 | Assistant proposal | Reincarnation, descendance and recursion consequences |
| V04-W04 | Assistant proposal | AV-01–AV-10 signature and bounded continuity rules |
| V04-W10 | Direct user intent plus assistant illustration | Mirror of the original encounter; doors mirror the original Hub |
| HCR-02 Regions and Acts index | Crosswalk | Registered Act identities and unresolved exact Mirror behavior |

## Recoverable implementation

No confirmed Act V runtime, scene, route contract or controller implementation
is identified in the baseline. Existing source that can support a future Act V
space is shared infrastructure, not Act V-specific gameplay:

- `src/input/ControlMap.js` — stable action names and physical bindings.
- `src/input/InputSystem.js` — movement/look, verb and context arbitration.
- `src/targeting/TargetingSystem.js` — target selection and aim state.
- `src/player/CoreVerbPhysicalizationSystem.js` — outward/inward/stabilize
  presentation.
- `src/routes/SiltPressureRouteSystem.js` — custody, charge, release,
  resistance and inventory publication.
- `src/routes/VascularRhythmRouteSystem.js` — rhythm, directional relationship
  and recovery.
- `src/routes/GraveMemoryRouteSystem.js` and Grave resonance/rupture systems —
  memory, residue and rupture evidence.
- `src/player/CoreEmbodimentSystem.js` and
  `src/player/CoreGrowthSystem.js` — Core organization and growth.
- `src/presentation/VisualHierarchyCompressionSystem.js` — presentation-only
  hierarchy compression.
- `public/data/visual/` and `public/data/build/hc030b1...json` —
  established visual contracts.

## Proposed Act V architecture

Act V should consume the shared runtime contracts from a connected scene or
route owner. It should not reproduce input, targeting, physics or material
owners inside a stand-alone test app.

### Primitive expression sequence

The sequence is a proposal, not a mandatory level list:

1. **Singularity/Dot** — one Core identity, movement/selection focus.
2. **Direction/Line** — orientation and aiming.
3. **Reflection/Circle** — stabilize a relationship and reciprocal response.
4. **Consumption/Triangle** — acquisition and inward work.
5. **Opposition/Square** — resistance, push/pull and structured custody.
6. **Formation** — placement and Core organization.
7. **Transmission** — Flow and regional/energetic consequence.
8. **Threshold** — the three continuity doors and the option to finish.

The exact geometry and degree of arcade reference are not fixed. Primitive
forms should be recognizable from the established 3→6→12 and triangle/circle
relationships, not unrelated arcade decor.

### Mirror rule

Act V should mirror Act I functions: the player enters an encounter with the
Core, Guide, Hub, movement, target and consequence language stripped to their
simplest form. It must not mirror the original Hub by copying an exact topology
before that topology is verified.
