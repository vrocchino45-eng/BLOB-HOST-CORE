# FC04-C Implementation Report

**Status:** Independent presentation implementation complete; FC04-B integration remains open.

**Base:** published FC04-C `18d83d889f603cb720c3e81558acd461c14db240`.

## Implemented

### Universal interaction readout

`src/presentation/Fc04InteractionReadout.js` derives a read-only presentation
state from existing targeting, Silt and custody state. It does not author
selection, custody, charge, launch or success.

The `PlaytestHudSystem` now shows a 48-pixel-or-more interaction readout for:

- Act I–V state;
- selected or held material;
- custody;
- charge progress;
- readiness;
- actual motion;
- contact/placement/release outcome.

The existing `VisualHierarchyCompressionSystem` publishes the active Act and
the Act I–V presentation profiles in the same frame-state presentation owner.

### D-pad menu

`StatusPageSystem` now uses one shared four-direction menu:

- D-pad Up: Host;
- D-pad Down: Core;
- D-pad Left: View;
- D-pad Right: Relationships.

The menu consumes existing frame-input menu edges. It does not remap buttons or
change gameplay state. Existing Core, Region, Controls and Telemetry detail is
integrated into the Host/Core/View/Relationships framework.

### Five-act visual runtime

`Fc04VisualDevelopmentSystem` publishes Act I–V presentation state and creates
presentation-only low-contrast spatial geometry for Act II–IV. Act V primitive
geometry exists only when an explicit authorized Act V mount sets
`frameState.fc04VisualDevelopment.actV.active === true` and the mounted cell is
`CELL_ACT_V_MIRROR_001`.

The geometry is non-targeting, non-physics and cannot change gameplay.

### Visual conflict suppression

The existing hierarchy compression system remains authoritative. FC04-C adds
explicit Act/profile publication and demotes the large interaction strip
instead of adding competing permanent effects.

## Captures

Rendered normal startup and D-pad menu captures are in
[captures](captures/):

- 640×360 Host menu;
- 960×540 normal Act I;
- 960×540 View menu;
- 960×540 Relationships menu;
- 1280×720 normal Act I.

These captures verify DOM and viewport presentation. They do not prove human
acceptance or ordinary traversal.

## Pending FC04-B integration

Pending exact Codex contract:

- explicit held-material aim;
- shoulder/RS action arbitration;
- aim-owned X release versus ordinary Pulse;
- menu and status edge reconciliation;
- D-pad versus LB/RB menu ownership;
- any remapping of existing controls;
- Act V lifecycle and return.

No substitute controller mapping or gameplay state was invented.
