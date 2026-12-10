# FC04-I3-E Director report

FC04-I3-E integrates the named five-Act geography through the existing Act lifecycle. Act I remains the production campaign from Surface through Aperture. The Mirror remains an ordinary development visit from the Relationships menu. Acts II through IV have registered geography with no playable mount in this candidate.

- Engineering source `fb4f725141967b8cb88e141a6476305e66990936`
- Independent geography source `d7e815da05d373f7f37670c5464fba858312ecd2`
- Early shared-file handoff `30910a81313f47f40a4796dbfd037d473761bdf7`
- Coordination bridge receipt `b3f60109d5532e1b9eccfe00f579410f58b779a7`

## Integrated ownership

[ActDevelopment](../../../src/modes/ActDevelopment.js) registers [the authored geography](../../../src/modes/fiveActDevelopment.json). [ModeController](../../../src/modes/ModeController.js) still owns mounted Act, region, cell and sequence. The [Host panel](../../../src/ui/StatusPageSystem.js) reads that mount and the existing Mirror access decision. Act II's chapter beats are embedded in the sandbox. Grave Expanse, Host Route Overlook and Helix Vista are the recorded progression lead-in. This registry creates no Act II completion or transition rules.

[MirrorMaterialSystem](../../../src/routes/MirrorMaterialSystem.js) uses the existing shared material routines with a two-specimen inventory and a primitive contact surface. Its native replay carries the same specimen through acquisition, directed release, contact and recovery. The accepted contact removed inward speed and recorded an actual receiver. Quantity remained two. The mounted off-axis miss is covered by the maintained tests. The visual profile and named geography never write physics, material custody, chemistry, receipts or progression.

## Qualification

- **235 passed** across the 22 maintained Node suites. The expanded shared-Act and Host panel assertions passed in a separate **12-test** run.
- **5 passed** in the static C63 Hub contract.
- **Vite production build passed.** The main chunk exceeded Vite's default warning threshold.
- **Browser verification passed** for no-query Surface startup, four D-pad menus, Mirror entry and return, Near/Far, native directed contact and retrieval, inspection, Core Work and actual Shift+T delivery. These were synthetic input checks.
- **Continuous Act I is partially qualified.** See [the recorded journey](JOURNEY.json) for the deepest observed route, simulated frame numbers and downloaded JSON hashes. The replay uses the normal input and update owners at a fixed 12.5 ms test cadence after rendered startup.

The earlier Surface stall was resolved by waiting for the Listening Fold's Pulse phase. A second replay showed the bot running past the Guide corridor before meeting sustained Stabilize. Reapproaching at the start of the corridor and pacing the hold passed Guide Threshold without changing a gameplay condition.

[Open blockers](BLOCKERS.md) separate continuous route coverage from maintained mounted checks. [Changed files and byte hashes](CHANGED-FILES.json) cover the isolated candidate. The report supports engineering review. Human acceptance, production promotion and Wave 16 remain pending.

## Reproduce

From this candidate, use its existing Vite dependencies and an empty output directory.

```powershell
node node_modules/vite/bin/vite.js build --outDir ../fc04-build
node scripts/runFc04Act1Journey.mjs ../fc04-build ../fc04-new-evidence
node scripts/checkC63HubRouteAccess.mjs
node --test scripts/testFc04SharedActs.mjs scripts/testFc04PresentationConvergence.mjs
```

The replay creates its own Edge profile and downloads directory beside its trace. `BLOB_BROWSER_EXECUTABLE`, `BLOB_CDP_PORT` and `BLOB_REPLAY_PORT` can point it at an existing Chromium executable or different free ports. Full exports, logs and build files stay in the isolated evidence directory. The publication contains scoped evidence excerpts and checksums.

## Latest continuous result

Surface Wake → Scar / Guide Threshold → Hub → Silt at 101.86 simulated seconds. Silt entry was witnessed. Native completion and return were not both observed. The browser saved 3,237,619 bytes with one native export event.
