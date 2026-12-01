# Game Build Strategy and Convergence Rules

## Purpose

This document defines how future build passes should be planned, implemented, reviewed, and accepted.

The goal is to prevent the project from becoming a pile of disconnected systems. Every pass must move the game toward a more cohesive, playable, readable, and intentional prototype.

This document should be treated as a required build reference for all future development.

---

# 1. Core Rule

Do not continue adding features unless the current playable slice feels stable, readable, and intentional.

A game prototype should not grow outward until the center works.

Each build pass must answer:

- What are we proving?
- What are we preserving?
- What are we deleting or disabling?
- What should the player see?
- What should the player feel?
- How do we know this pass worked?

If those questions are not answered, the pass should not begin.

---

# 2. Build Modes

Every pass must be assigned one of the following modes.

## 2.1 Audit Mode

Used when the build feels tangled, broken, duplicated, inconsistent, or unclear.

Audit Mode does not add new features.

Audit Mode identifies:

- active systems
- duplicated systems
- deprecated systems
- broken systems
- placeholder systems
- visual conflicts
- input conflicts
- camera conflicts
- state-machine conflicts
- files to keep
- files to delete
- files to quarantine

Audit Mode output must include a keep/delete/disable list.

---

## 2.2 Convergence Mode

Used when multiple systems exist but do not feel cohesive yet.

Convergence Mode reduces the build toward one clean playable slice.

Convergence Mode priorities:

1. one movement model
2. one camera model
3. one render path
4. one HUD model
5. one interaction model
6. one state machine per major actor
7. one clear visual target
8. one complete player loop

Convergence Mode should delete or disable anything that fights the target slice.

---

## 2.3 Feel Mode

Used when the build technically works but does not feel good.

Feel Mode focuses on:

- movement response
- input timing
- animation timing
- camera follow
- hit feedback
- ability feedback
- transition timing
- screen readability
- player orientation
- tactile response

Feel Mode should avoid adding new content.

---

## 2.4 Visual Lock Mode

Used when the game functions but looks inconsistent, cluttered, flat, or visually confused.

Visual Lock Mode defines:

- palette
- scale
- shape language
- sprite style
- depth language
- UI placement
- animation style
- foreground/midground/background rules
- player readability rules

Visual Lock Mode should produce reference screenshots or target compositions whenever possible.

---

## 2.5 Feature Mode

Used only after the current slice passes its acceptance tests.

Feature Mode may add:

- new regions
- new enemies/entities
- new abilities
- new menus
- new data systems
- new progression systems
- new effects
- new content

Feature Mode is not allowed if the current playable slice is unstable or visually unclear.

---

# 3. Required Pass Format

Every planned build pass must use this structure.

## Pass Title

Short name of the pass.

## Pass Mode

Audit, Convergence, Feel, Visual Lock, or Feature.

## Purpose

One clear sentence explaining what this pass is proving.

## Allowed Scope

What this pass is allowed to touch.

## Forbidden Scope

What this pass is not allowed to touch.

## Systems Locked

Systems that must not be changed unless they are directly broken.

## Files / Systems to Inspect

Specific files, folders, systems, or scenes that must be reviewed before changes are made.

## Delete / Disable Targets

Old, duplicated, placeholder, or conflicting systems that should be removed or quarantined.

## Implementation Tasks

The actual build tasks.

## Visual Target

What the screen should look like after the pass.

## Feel Target

What the player should feel after the pass.

## Acceptance Tests

A pass/fail checklist. The pass is not done until these are true.

## Regression Tests

Things that worked before and must still work after the pass.

## Notes for Next Pass

What should be considered next, but not added yet.

---

# 4. Planning Rules

## 4.1 Plan in Milestones, Not Endless Versions

Version numbers are useful for tracking, but they should not become the design structure.

A milestone should define a playable result.

Good milestone:

> First playable minute feels intentional.

Bad milestone:

> Add five more systems.

---

## 4.2 Every 5-Pass Plan Must Have a Single Shared Goal

A 5-pass plan should not be a random list of improvements.

All five passes should serve one shared milestone.

Example:

> Milestone: Make the first playable minute coherent.

Then the passes might be:

1. Audit and delete conflicting systems
2. Lock movement and camera
3. Lock visual composition
4. Lock one interaction and transition
5. Polish the first playable minute

---

## 4.3 The Blueprint Is a Constraint, Not a Shopping List

The blueprint defines the identity and direction of the project.

It does not mean every system should be added immediately.

Bad use of blueprint:

> This region has chemistry, entities, orbiters, risks, gates, lore, and microclimates, so add them all.

Good use of blueprint:

> This region’s identity is aperture, focus, opening, and field depth. For this pass, express that only through camera, color, shape, and one gate behavior.

---

## 4.4 Do Not Add Around Broken Systems

If a system is broken, duplicated, or visually conflicting, do not build around it.

Fix, remove, or replace it first.

---

## 4.5 No Hidden Old Systems

Deprecated code must not remain active underneath new systems.

Old systems may be archived, but they should not continue rendering, updating, colliding, or receiving input.

---

# 5. State Machine Requirement

Every major gameplay object must have explicit states.

Loose behavior creates overlap, bugs, and visual confusion.

## Player State Machine Should Define

- idle
- moving
- interacting
- attacking / using ability
- damaged
- transitioning
- menu open
- disabled / locked

## Camera State Machine Should Define

- follow
- rail
- landing
- transition
- cinematic
- locked
- debug

## Interaction State Machine Should Define

- inactive
- available
- highlighted
- activated
- resolving
- completed
- failed

## Animation State Machine Should Define

- idle
- anticipation
- active
- recovery
- interrupted
- complete

No input or animation should bypass the state machine.

---

# 6. Visual Cohesion Rules

Every game must define a visual language before expansion.

## Required Visual Rules

- player scale
- object scale
- camera distance
- HUD safe zone
- color palette
- background depth style
- foreground obstruction style
- animation style
- effect style
- menu style

## Visual Red Flags

A pass should stop and enter Visual Lock Mode if any of these are visible:

- duplicate player objects
- old placeholder art visible
- mixed sprite resolutions
- UI covering gameplay
- inconsistent scale
- unclear interactable objects
- unclear player facing direction
- unclear hit or ability feedback
- unreadable foreground/background separation

---

# 7. Input Cohesion Rules

Inputs must be stable and intentional.

Do not keep changing controls unless the current mapping is proven wrong.

Every control must have:

- one primary action
- one readable response
- one state condition where it works
- one state condition where it does not work

If one button triggers multiple unrelated systems, the input model must be cleaned.

---

# 8. HUD and Menu Rules

HUD should support the game, not become the game.

## HUD Must Show

- only what the player needs right now
- current state
- current objective
- current ability feedback
- interaction prompt when relevant

## HUD Must Avoid

- debug clutter
- large permanent text blocks
- overlapping panels
- multiple competing tabs
- hidden scroll content
- covering the player
- covering targets or gates

Debug information should live in a debug page, not the main play HUD.

---

# 9. Acceptance Test Rules

No pass is complete without tests.

Acceptance tests should be concrete and repeatable.

Examples:

- Player can move for 90 seconds without getting stuck.
- Gate works 10 out of 10 attempts.
- No duplicate player/core/wrestler renders.
- HUD does not cover the player.
- Ability produces visible start, active, and end feedback.
- Transition returns control correctly.
- No deprecated placeholder object is visible.
- Objective can be completed without debug intervention.
- Controller and keyboard inputs do not conflict.
- Camera keeps the player readable at all times.

If a pass fails acceptance tests, the next pass must repair it before new features are added.

---

# 10. Regression Test Rules

Every pass must protect what already worked.

Regression tests should include:

- app loads
- main scene starts
- player appears
- player moves
- camera follows correctly
- menu opens and closes
- current objective works
- no console-breaking errors
- no old visual overlays return
- no controls are lost

A pass that adds a feature but breaks the base loop is not successful.

---

# 11. AI Build Assistant Rules

When using AI for build help, the AI should follow these rules.

## The AI Should Not

- keep adding features without checking the current slice
- preserve old code just because it exists
- patch around duplicated systems
- assume “continue” means “add more”
- treat the blueprint as a feature checklist
- mix visual, input, data, and progression changes without a reason
- create placeholders unless explicitly marked
- leave deprecated systems active

## The AI Should

- ask what milestone the pass serves
- identify what should be frozen
- identify what should be deleted
- define acceptance tests before implementation
- keep build passes small and testable
- separate audit, feel, visual, and feature work
- prioritize one clean player loop
- explain when a codebase is too tangled for patching
- recommend convergence before expansion

---

# 12. Project-Specific Addendum: BLOB

## Current Strategic Goal

BLOB should prioritize a coherent first playable slice before further expansion.

Recommended first milestone:

> First playable minute: Surface Landing → Rail/Gate Transition → Hub Landing.

## BLOB Priority Order

1. core movement
2. camera/depth feel
3. visual readability
4. one gate transition
5. one ability with clear feedback
6. one objective
7. one region identity
8. one complete playable loop
9. then expansion

## BLOB Frozen Scope Until First Slice Works

Do not add:

- new regions
- new orbiters
- new chemistry systems
- new workbook sheets
- new HUD tabs
- new lore systems
- new entities beyond what the slice needs

## BLOB Required Systems

- one core renderer
- one core movement model
- one camera model
- one landing state
- one rail/transition state
- one gate interaction model
- one HUD model
- one ability feedback model

## BLOB Visual Target

The first playable slice should clearly show:

- the core as the visual anchor
- a readable landing space
- a sense of depth
- a clear gate or threshold
- a distinct hub destination
- foreground/midground/background separation
- no old placeholder visuals
- no duplicate core/orbiter/entity layers

## BLOB Feel Target

The player should feel:

- oriented
- pulled forward
- able to read where to go
- able to trigger an interaction clearly
- able to see ability feedback
- able to transition without confusion
- like the world is strange but intentional

## BLOB Acceptance Tests

- Game loads into the correct starting slice.
- Core appears once.
- Player can move for 90 seconds without getting stuck.
- Camera keeps the core readable.
- HUD does not cover the core or gate.
- One gate interaction works 10 out of 10 times.
- Transition does not reset the player unexpectedly.
- One ability has visible feedback.
- One objective can be completed.
- No deprecated placeholder entities are visible.
- No old movement/camera system is still active underneath the new one.

---

# 13. Project-Specific Addendum: Wrestling Prototype

## Current Strategic Goal

The wrestling prototype should prioritize a readable 30-second match slice before adding modes, character creation, rosters, or advanced moves.

Recommended first milestone:

> One ring, two wrestlers, walk, punch, grapple, knockdown, pin attempt.

## Wrestling Priority Order

1. ring geometry
2. wrestler scale and anchor points
3. movement on mat plane
4. walk animation
5. strike timing
6. grapple alignment
7. knockdown state
8. pin state
9. match loop
10. then expansion

## Wrestling Frozen Scope Until First Slice Works

Do not add:

- character creator
- extra wrestlers
- extra match types
- entrances
- advanced turnbuckle systems
- complex AI
- multiple arenas
- extra HUD panels

## Wrestling Required Systems

- one ring renderer
- one mat coordinate system
- one wrestler renderer
- one wrestler state machine
- one input model
- one collision model
- one grapple alignment model
- one knockdown model
- one pin model

## Wrestling Visual Target

The first playable slice should clearly show:

- ring corners aligned with ropes and mat
- wrestlers standing on the mat plane
- consistent sprite scale
- clear facing direction
- readable walk cycle
- punch with windup/contact/recovery
- grapple lock-up with both wrestlers aligned
- downed wrestler visibly lying down
- pin attempt visibly different from generic overlap
- no duplicate old shape-sprite overlays

## Wrestling Feel Target

The player should feel:

- immediate control
- clear ring boundaries
- readable contact
- simple but responsive attacks
- satisfying lock-up timing
- obvious knockdown state
- obvious pin attempt state

## Wrestling Acceptance Tests

- Game loads directly into a match unless character setup is intentionally selected.
- Ring ropes align with mat corners.
- No duplicate wrestler overlays are visible.
- Both wrestlers stay grounded to the mat plane.
- Walk animation is visibly different from idle.
- Punch has anticipation, contact, and recovery.
- Grapple visibly locks both wrestlers together.
- Knockdown uses a separate lying state.
- Pin uses a separate pinning state.
- HUD does not cover the wrestlers.
- Input does not trigger unrelated menu states during a match.
- Match can run for 30 seconds without visual/state corruption.

---

# 14. Build Pass Template

Use this template for every future pass.

## Pass Name

## Project

## Pass Mode

Audit / Convergence / Feel / Visual Lock / Feature

## Milestone Served

## Purpose

## Allowed Scope

## Forbidden Scope

## Systems Locked

## Files / Systems to Inspect

## Delete / Disable Targets

## Implementation Tasks

1.
2.
3.

## Visual Target

## Feel Target

## Acceptance Tests

- [ ]
- [ ]
- [ ]

## Regression Tests

- [ ]
- [ ]
- [ ]

## Notes for Next Pass

---

# 15. Final Rule

A build pass is not successful because it added something.

A build pass is successful when the game becomes clearer, more playable, more readable, more stable, or more intentional.

When in doubt, reduce before expanding.
