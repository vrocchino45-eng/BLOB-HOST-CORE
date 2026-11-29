# PF11 C01 application-readiness phase attribution

Audit for M01 release reliability. Scope is diagnostic instrumentation on exact promoted IN05. Preserve PF09/10, browser pins, existing timeouts, 18 assertions, render profile and native scheduling. Keep application readiness and simulation ownership. Delete or disable none. Quarantine hook and caches. No production optimization. Visual and feel target is unchanged.

The bounded hypothesis was delay before delivery of the routed main module versus later readiness. One run warms a shared Vite cache; three subsequent trials use the same browser profile and pinned C01 workload. Module timings measure the requested server response. They overlap navigation. Application probe visibility, scenario mounts and the 18 assertion outcomes remain separate.

| Trial | Vite (s) | Browser (s) | Main response (s) | Navigation (s) | App probe (s) | Scenario readiness (s) | Assertions (s) | Passed |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| warm-seed | 1.56 | 2.88 | 0.66 | 17.46 | 3.31 | 20.35 | 1.18 | 18 |
| warm-a | 1.49 | 2.44 | 0.85 | 14.75 | 4.76 | 26.08 | 1.59 | 18 |
| warm-b | 1.66 | 3.18 | 1.87 | 10.69 | 2.94 | 20.52 | 1.02 | 18 |
| warm-c | 2.00 | 11.18 | 0.97 | 15.66 | 3.80 | 22.36 | 0.78 | 18 |

3 of 3 scored runs passed 18 assertions. Source, timings and failed history are retained. Node process CPU does not include Chromium. The actual WebGL backend is recorded and GPU occupancy is unmeasured. The local instrumentation sampling/formatting cost was 0.0465 ms per record, excluding console and browser overhead. A limited set of normal runs supplies no causal attribution for the prior intermittent timeout.

The first PF11 driver stopped before starting a browser due to its missing local evidence-directory binding. Only that driver path was corrected. Existing C01 logic, arguments and timeout behavior were preserved. Acceptance is a phase-resolved witness and unweakened regression. Next pass may isolate module-cache, runtime boot and renderer startup with independent browser-side counters if another incident supplies a matching failure.

[Phase record](PF11-qualification.json) · [Raw timings](PF11-timings.json) · [Hook](PF11-stage-hooks.mjs)
