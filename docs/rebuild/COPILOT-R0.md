# R0 · Copilot read-only audit of Surface Wake, Guide Threshold and Hub

Audit the first playable minute on [FC04-I3-F](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/tree/42ebd1bfb872e37981da4af096ec0e441d8e48e1) at commit `42ebd1bfb872e37981da4af096ec0e441d8e48e1`. This is an independent source review for the BLOB rebuild. The comparison candidate is separate from main. Confirm the commit before reviewing. If the checkout differs, read the pinned files directly or report the access gap.

**Read-only scope**

Trace a normal Surface Wake launch through a moving packet, the Listening Fold, Scar / Guide Threshold and Hub arrival. Trace one missed or early input and the retry. Identify the authoritative writers for interaction, movement, targeting, crossing and return of control. Distinguish observation by HUD, audio and telemetry from gameplay decisions.

**Return the findings in your task summary or issue response only.**

- Cite the inspected SHA and exact file and symbol for each handoff.
- List KEEP, MIGRATE, RETIRE and UNKNOWN recommendations. Flag any competing writer, stale-state risk or missing test with supporting evidence.
- Compare normal input with the existing browser replay and `docs/planning/fc04-i3-f/JOURNEY.json`. Distinguish previous results from checks actually run.
- Give the smallest regression case for the most consequential gap, or explain why no gap was found.

Do not change any files, create commits, implement fixes, modify settings, start workflows or merge. Leave any automatically opened work branch empty. No gameplay, test or control changes. Stop after the report.
