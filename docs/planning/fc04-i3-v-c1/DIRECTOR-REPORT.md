# FC04-I3-V-C1 Director Report

**Status:** isolated visual candidate for review; not a completed five-Act visual lock.  
**Source pin:** FC04-I3-E `6eda2a5d895226b6f73b22e81a75a10133fba632`  
**Candidate branch:** `candidate/fc04-i3-v-c1`

## Runtime changes

This candidate adds presentation-only cues in the existing `Fc04VisualDevelopmentSystem`:

- A selected-target halo reads the existing targeting snapshot.
- A custody cage and charge arc read the current interaction readout.
- An intended-direction arrow and endpoint read the validated aim vector. Both are explicitly tagged as intent, not the physical trajectory.
- One primitive point is added only on the authenticated Act V Mirror mount.

`GameRuntime` supplies the existing targeting owner as a read-only source. No control mapping, targeting authority, material, physics, lifecycle, audio level, chemistry, progression, or gameplay system was changed. Existing systems already hide these world cues while a menu is open. No legacy effect path was removed or disabled in this pass.

## Runtime qualification

Rendered browser captures were recorded at the pinned integration and candidate revisions. The exact baseline/candidate Surface Wake, Relationships menu, Mirror entry and selection pairs are indexed in `capture-manifest.json`. Four menu-family captures, Near/Far, a reduced viewport, selected state, custody, intended aim, full charge, deliberate release and a post-contact frame are also present.

Controller input was supplied through a synthetic browser Gamepad API. This is a deterministic UI exercise, not a physical-controller trial or human playtest. The live HUD showed `TARGET SELECTED`, `CUSTODY HELD`, `AIM LATCHED` and `CHARGE 100% READY`. Local telemetry from the same Mirror run records deliberate `released-with-trajectory`, native opposition and `accepted-stop-inward` at the authored receiver. Capture timing and all PNG hashes are in the manifest; the post-contact image is a near-event frame, not a frame-accurate proof of the contact response.

## Validation

- Presentation regressions: 9 passed.
- Shared-Acts regressions: 5 passed.
- Production build: passed, 191 modules transformed. Existing >500 kB chunk warning remains.
- Browser viewport: normal 1600×900 and reduced 1000×563; the canvas rendered at 800×450 in the reduced case.
- Near/Far toggle: View menu changed from Far World to Near World.

These results do not qualify every Act I region, all route transitions, small-screen readability of every cue, enabled/disabled context labels, physical controller behavior, or a human acceptance run.

## Geography and integration boundary

Acts II–IV remain gated in the pinned runtime. The accompanying SVGs are non-playable spatial studies only; they add no region registration, mount, progression, or gameplay owner. Act I remains the only production campaign focus. The Act V Mirror remains the shared playable counterpart and keeps the existing material/physics authority.

## Keep / suppress register

| Candidate | Decision | Rationale |
|---|---|---|
| Target halo, custody cage, charge arc, intended-aim arrow and endpoint | KEEP | Additive, read-only cues over the authoritative interaction states; hidden in menus. |
| Primitive Mirror point | KEEP | Small additive mark on the authenticated Act V mount; no gameplay semantics. |
| Existing HUD, region geometry, calibrated audio and legacy presentation owners | KEEP | Not replaced; no verified evidence in this pass supports removing these owners. |
| Competing legacy effect paths | UNRESOLVED | No path was disabled. A matched full-journey visual review is required before suppression. |
| Acts II–IV SVG studies | ARCHIVE WITH CANDIDATE | Planning studies only; not active runtime content. |

## Remaining work / stop condition

The candidate improves the shared interaction readout and Mirror presentation, but does not complete the entire requested lock. Remaining qualification includes Act I captures across Surface through Aperture, navigation and functional readability without labels, context labels enabled and disabled, actual-motion testing on a physical controller, a matched missed-trajectory/recovery capture, more viewport checks, and integration review of any legacy effect suppression. Acts II–IV require Director/engineering authorization before runtime implementation.

No production merge, Wave 16 promotion, human acceptance claim, or campaign progression change is included. Request combined Director review before any promotion.
