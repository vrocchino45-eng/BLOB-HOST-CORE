# PF10 C01 startup reliability and bounded cache attribution

Audit for release reliability. IN04 3d0f4eef0e9b7f216c953da31189e08ba979fb83. Preserve PF09, game scheduling, timing, rendering quality, physics, browser pins, assertions and timeouts. Allowed scope is phase instrumentation and Vite cache-warmth comparison in isolated test execution. Keep timing and readiness owners. Delete or disable none. The renderer, runtime and C01 case stayed unchanged in source. Ordinary visual and feel targets remain governed by IN04.

The retained Wave 13 failure stopped in the application probe wait after navigation, before scenario mount readiness and assertions. The original suite passes the timeout object in the argument position of Playwright waitForFunction, which is consistent with the observed default 30-second wait. No timeout was altered. The original retry passed all 18 assertions. The new stage samples retain process-relative times and distinguish Vite, browser launch, navigation, app probe visibility, staged mount readiness and assertion execution.

| Trial | Vite (s) | Browser (s) | Navigation (s) | Probe wait (s) | Mount readiness (s) | Assertions (s) | Passed |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| warm-seed | 2.84 | 14.70 | 23.13 | 4.03 | 24.61 | 1.27 | 18 |
| cold-a | 2.50 | 6.67 | 20.57 | 3.26 | 23.04 | 1.07 | 18 |
| warm-a | 3.22 | 4.16 | 11.88 | 3.25 | 22.30 | 0.89 | 18 |
| cold-b | 1.86 | 9.76 | 17.91 | 4.59 | 26.05 | 1.44 | 18 |
| warm-b | 1.91 | 4.28 | 24.62 | 4.85 | 26.82 | 1.30 | 18 |

5 of 5 trials obtained the original 18 C01 assertions. The seed warms the named cache; two alternating cold/warm brackets measure the same source and launcher. Small sample size and overlapping Vite, browser and host costs leave cache attribution inconclusive. CPU values are Node process counters, outside Chromium CPU/GPU occupancy. The pinned software WebGL renderer is recorded by every completed wrapper. A 12000-sample local formatting/measurement probe averaged 0.0345 ms per stage record. Console I/O and native browser scheduling costs are unmeasured. No data supports a scheduler, render quality or timeout change.

Acceptance evidence keeps failed and successful original attempts, phase counts, workload identity, input pins and fixed regression conditions. Re-run longer paired trials with isolated Chromium-process and system counters before any causal startup optimization. Keep PF09 as a separate hidden-object audit.

[Stage telemetry](PF10-qualification.json) · [Matched trials](PF10-timings.json) · [Instrument](PF10-stage-hooks.mjs)
