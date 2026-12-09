# FC04-C — D-pad menu architecture

**Status:** Proposal. Codex must reconcile bindings and contexts before runtime use.

## Direction contract

| Direction | Menu | Contents |
|---|---|---|
| Up | Host | World/region, territory, progression, environmental conditions, retained consequences |
| Down | Core | Inspection, organization, internal geometry, chemistry, Core Work, capabilities |
| Left | View | Near/Far, camera, HUD visibility, contextual labels, analytical presentation |
| Right | Relationships | Selected material, custody, support, structure, energy/Flow, resistance |

View/Menu or Menu/Start opens Status and diagnostics. LB/RB act as tabs inside
the framework. B/Escape closes or cancels.

## Interaction rules

- four directions from one menu framework;
- no independent nested implementations per Act;
- open/close, navigation, confirm and cancel share semantics;
- no gameplay edge is consumed by menu navigation;
- menu use pauses or suspends interaction according to the existing owner;
- Close restores the same gameplay context;
- repeated directional navigation does not remap gameplay controls;
- frequent Core inspection and camera framing remain rapid;
- complex data is progressive disclosure;
- action hints consume the actual standardized control contract.

## Reuse existing systems

- `StatusPageSystem` for system detail;
- `InspectionCameraSystem` and Core Work for Core context;
- `PlaytestHudSystem` for short current-action/outcome;
- `QuickLookInspectorSystem` for optional identity/diagnostic detail;
- `ContextualWorldLabels` for local world-space labels;
- `VisualHierarchyCompressionSystem` for demotion of competing support.

No second menu owner or independent diagnostic HUD is allowed.
