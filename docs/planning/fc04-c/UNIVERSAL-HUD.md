# FC04-C — Universal HUD specification

## Hierarchy

### 1. Primary world-space feedback

The target or held material, charge and readiness, intended direction, actual
motion, contact, resistance, rejection and recovery remain in world space.
These cues dominate; text confirms them.

Minimum 48 CSS pixels is an initial target for critical selection/custody cues
at 640×360. It is not a maximum.

### 2. Persistent screen-space state

- Core condition;
- operational reserve;
- stability;
- Core organization summary;
- Host and regional condition.

### 3. Contextual screen-space state

- lawful available action;
- current interaction state;
- relevant input glyph;
- accepted/rejected outcome;
- transition/safety requirement.

### 4. Optional analytical state

- material identity;
- structure/relationship;
- normalized pressure or measured energy;
- chemistry;
- telemetry/diagnostics.

## Slot model

Use one existing primary action/outcome slot, a quiet state corner and optional
menu/inspection panels.

No additional permanent meters or duplicate dialogue strip.

## World/screen correspondence

| State | World expression | Screen expression |
|---|---|---|
| Eligible target | Open corners or reticle | “Target available” only as confirmation |
| Selected target | Deliberately held attention geometry | Selected target identity |
| Held custody | Substantial grip/tether/closed clasp | Held material identity |
| Push/Pull | Actual displacement and opposite movement | Brief Push/Pull label |
| Aim | Large directional line or arrow | “Aim” and cancel/commit hint |
| Charge | Accumulating embodied geometry | Progress, never readiness by itself |
| Ready | Authorized visual lock and clear shape | “Ready”/commit prompt |
| Release | Physical handoff plus realized motion | “Released”/actual outcome |
| Contact | Local ring/deformation at accepted location | Contact type |
| Resistance/Miss | No fake effect; continued actual motion or stop | Resistance or miss/rejected |
| Recovery/Placement | Recoverable body or explicit seat | Reacquired/seated/extracted |

## Readability rules

- shape and spatial relationship precede color;
- motion is short and tied to an accepted event;
- no translucency may obscure the player or held material;
- intended direction never appears as guaranteed trajectory;
- no success cue appears before an accepted outcome;
- analytical labels remain hidden from ordinary play;
- menu and world prompts must use the accepted Codex control contract.
