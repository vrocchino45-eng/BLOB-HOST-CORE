# BLOB: HOST CORE

Start with [the rebuild plan](docs/rebuild/README.md). Verify the request, repository, branch, commit and working tree before beginning. This setup branch compares FC04-I3-F. A comparison does not promote a candidate.

## Codex

- Own the source audit, integration, shared interfaces, regression plan and consolidated report. Record one writer per state and one editing owner per file per pass.
- Give Copilot a bounded assignment with the base SHA, allowed paths, exclusions, acceptance tests and a return format. Verify assignment and returned evidence on GitHub. A prepared issue is only a request.
- For R0, work read-only on gameplay. Record which behaviors to keep, migrate, retire or investigate. Keep later implementation separate, isolated and reviewable. Preserve history and the Director's local work.
- Review overlapping systems before any integration. Repeat the relevant checks on the combined revision. Separate historical evidence, tests you ran and human playtesting.
- “Continue” resumes the current pass. Preserve the 3 → 6 → 12 foundation, player control, sensory calibration and the causal link between Host chemistry and local play.

## Working agreements

Use the assigned issue or current Director request to determine scope. Never infer permission to merge, publish private playtest material, change repository settings or rewrite history. Stop on a mismatched base and report the exact discrepancy. Use narrow diffs. Keep controls and test thresholds unchanged unless specifically assigned.

For a quick check in a prepared checkout, run `node scripts/checkC63HubRouteAccess.mjs` and `node --test scripts/testFc04PresentationConvergence.mjs scripts/testFc04SharedActs.mjs`. Use a fresh build output directory for production validation. Full commands and evidence limits are in the rebuild plan.
