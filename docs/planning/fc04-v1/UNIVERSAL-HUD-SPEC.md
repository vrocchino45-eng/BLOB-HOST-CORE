# FC04-V1 — Universal HUD specification proposal

**Status:** Proposal for Director approval. It proposes no runtime implementation.

## Information hierarchy

### Tier 1 — always functionally dominant

1. The target or held material.
2. The authoritative outcome of the active verb.
3. The selected intended force/direction.
4. Actual contact, resistance or consequence.

These are world-space or embodied elements: silhouette, geometry, deformation,
particles, sound and transient line/triangle/ring language.

### Tier 2 — contextual screen information

- context action text;
- charge progress and release authorization;
- custody state;
- target selection/rejection;
- placement/extraction state;
- short regional objective.

Text is a fallback or confirmation, not the primary state representation.

### Tier 3 — quiet persistent state

- Core condition and reserve;
- Host/environment condition;
- operational stability;
- current region/camera mode;
- optional controller reference;
- optional diagnostic labels.

Permanent HUD meters are disallowed unless the controlling owner and
human-acceptance evidence justify them.

## World-space versus screen-space

| Information | Preferred layer |
|---|---|
| Target/selection | World-space bracket, sightline and target state |
| Held custody | World-space held object and grip/seat relation |
| Pulse/Absorb/Stabilize | Embodied geometry and transient motion |
| Aim direction | World-space transient line; never a predicted trajectory |
| Charge | Embodied shell plus short contextual text |
| Contact/resistance/impact | Target deformation, transient ring and impact audio |
| Placement/extraction | World-space seat relationship and receipt-backed cue |
| Core condition | Quiet status panel or Core inspection |
| Reserve/stability | Contextual HUD or Core view |
| Host/environment | Regional state and restrained status strip |
| Contextual action | Short lower-screen text |
| Diagnostic labels | Hidden by default; F1/F2 or Status |

## Symbols

- Pulse: downward triangle for outward work.
- Absorb: upward triangle for inward work.
- Stabilize: circle/polygon relationship and boundary coherence.
- Custody: retained object ID and explicit held/seat state.
- Charge: one transient progress cue, clearly distinct from launch readiness.
- Direction: single intended-direction line.
- Contact: receipt-backed ring or deformation at the actual contact point.
- Resistance: target change and environmental opposition.
- Rejected action: a brief, readable negative/interrupt cue.
- Placement/extraction: site relationship, not a replaced material entity.

## Placement

The existing `PlaytestHudSystem` can remain the screen-space integration point.
It must stop duplicating the visual owner's detail. New HUD fields should be
one line or compact panel, not an extra permanent diagnostic dashboard.

The GuidePrompt remains the primary first-minute instruction. Tissue/region
status remains secondary. Debug overlays remain hidden by default.
