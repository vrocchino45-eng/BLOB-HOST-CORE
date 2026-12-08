# FC03-I2 changed-file register

Compared with FC03-I1 `7cfa2b7f9d92a148bf33719a2a6f30af28076d7c`:

1. `src/routes/SiltPressureRouteSystem.js` — selectively adds P2's optional
   ledger-backed inventory projection to the existing current-step interaction
   publication and reuses the captured identity snapshot.
2. `scripts/testFC03SiltMaterialInteraction.mjs` — adds inventory parity,
   custody, generation, seat, off-step and telemetry serialization assertions
   while retaining I1 cases.
3. `scripts/testFC03P2MountedSiltEntry.mjs` — imports the exact pinned P2
   authored-entry qualification test (blob `89590c1b76f6a697ced807ded1072c22efd6fe93`).
4. `docs/planning/fc03-i2/INTEGRATION-MANIFEST.json` — source pins, selected
   integration decisions and exact changed-file fingerprints.
5. `docs/planning/fc03-i2/DIRECTOR-REPORT.md` — integration findings, limits
   and outstanding qualification gates.
6. `docs/planning/fc03-i2/TEST-RESULTS.md` — reproducible regression, build,
   normal-startup, traversal and telemetry evidence.
7. `docs/planning/fc03-i2/PLAYTEST-SHEET.md` — concise, non-engineering
   instructions for a later Director-approved human test.
8. `docs/planning/fc03-i2/CHANGED-FILES.md` — this register.

No I1 presentation, input, audio, physical-owner, telemetry-owner or protected
gate files were changed. No P2 history was rewritten, and no production or
dependency files were merged.
