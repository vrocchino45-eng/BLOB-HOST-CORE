# DD-00.4 — Proposed dependency and release matrix

All D0; no release. Coordination peers are review relationships, not a serial dependency graph. G/U are shared reference inputs, not blanket approval gates.

| Discipline | Reference inputs | Coordination peers | Interface concern |
|---|---|---|---|
| G | None | U,T,Q,X | Authority and revision control |
| U | G | M,E,CH,C,T | Shared terminology and invariants |
| C | G,U | R,M,E,CH,H,I,V,S,T,Q | Core anatomy and state contracts |
| R | G,U | C,W,H,A,T,Q | Identity and inheritance |
| W | G,U | C,R,H,A,M,T,Q | Region and route contracts |
| H | G,U | C,W,R,M,E,CH,T,Q | Host regulation |
| A | G,U | W,H,R,C,Q | Journey and continuity |
| M | G,U | C,W,E,T,Q | Load paths and attachment |
| E | G,U | M,C,CH,T,Q | Settlement and units |
| CH | G,U | C,E,H,W,T,Q | Material and reaction accounting |
| V | G,U | C,W,H,I,UI,T | Read-only visual expression |
| S | G,U | C,W,H,I,T | Read-only acoustic expression |
| I | G,U | C,M,E,CH,UI,T,Q | Intent and settlement |
| UI | G,U | I,C,V,T,Q | Read-only display and input modes |
| T | G,U | C,M,E,CH,I,UI,Q,X | Ownership and update order |
| Q | G,U | T,X and affected disciplines | Evidence and regression |
| X | G,U | T,Q and affected disciplines | Conflict and release control |

## Release gates
- Design: exact source and sheet revision, bounded scope, named owner, explicit output paths, review criteria; no runtime writes. D1 development may be authorized without functional qualification; D3 approval remains separate.
- Implementation: approved exact drawings, pinned baseline, named owner, explicit permitted files, locked interfaces, relevant MF equation IDs and units where numerical, acceptance and regression tests, no shared-file collision. D4 release is scoped; no integration implied.
- Integration: candidate hashes, reviewed diffs, relevant native/integrated evidence, regression and performance results, conflict resolution, Director authorization. Human testing when applicable, recording cap 25 minutes. No automatic Q promotion.

## Shared-file reservations (not write grants)
| Path | Potential packages | Rule |
|---|---|---|
| src/player/CoreEmbodimentSystem.js | C-WP01/02/03/05 | One runtime writer per authorized interval; other teams use read-only snapshots or offline artifacts |
| src/player/CoreRadialPerformanceSystem.js | C-WP02/04/06 | MF and reserve ownership review |
| src/player/PlayerMovementController.js | C-WP04/06 | Preserve movement authority; mechanical coordination |
| src/ecology/OrbiterSystem.js | C-WP05 and R | Identity ownership unresolved; no continuity implementation |

Paths are prior pinned audit findings, not exhaustive write sets. Actual owner assignment and current dependency verification remain pending. No runtime files authorized.

## Release record template
Package ID; design/implementation/integration permission; exact drawing IDs/revisions/hashes; source baseline; named owner and reviewer; allowed paths; forbidden paths; locked contracts; dependencies and evidence IDs; acceptance tests; regression tests; integration tests; rollback; disposition and Director approval. Missing required field blocks that release only.

## Preservation
Keep existing qualified systems and HC/LS1/AR05/MF/Wave history. Delete/disable/quarantine: none authorized. IN06 isolated, M01 unqualified, v19 gated, Wave16 unopened. DD-01 unopened.
