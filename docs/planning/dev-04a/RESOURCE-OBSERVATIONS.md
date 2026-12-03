# DEV-04A resource observations

## Initial blocker snapshot

At the published blocker commit, no game session ran because the missing dependency prevented the authored-route harness and production build from starting. The later Windows/browser measurements are recorded separately below. No optimization or resource improvement is claimed.

## Existing instrumentation available for a later authorized run

- `SystemRegistry` samples per-system elapsed time every 60 frames. It also emits qualifying hitch observations when raw frame delta is at least 120 ms, with a 30-frame cooldown; the slow-system threshold is 2 ms.
- `SessionTelemetrySystem` supports Shift+T JSON export and Shift+M manual markers, with movement samples, periodic Core snapshots, and Silt/flow observer state.
- These are instrumentation capabilities. The initial blocker report had no DEV-04A export or session data; later Edge runs captured REC1 exports and FrameTruth timing as documented below.

## Build/workspace figures (not runtime performance)

- The accepted DEV-03D full/sparse builds each emitted 541 files totaling 5,536,183 bytes, with matching file-list SHA-256 `311a1da4720d91e9003a8fcffc394a1046c5a06948a42fe7c4895ded0059d0c8`.
- Accepted build durations were approximately 97,343 ms full and 54,661 ms sparse. They are prior wall-clock observations, not a controlled comparison and not game frame timing.
- The initial DEV-04A fresh build was blocked before Vite started. Subsequent full/sparse builds are documented below. Workspace size, lockfile size, build duration, and AI/session usage are not substitutes for runtime CPU or process-memory measurements.

## Required evidence if a later run is authorized

Record timestamped per-system/frame timing, qualifying hitches, process CPU and resident memory, entity/event counts, and start/end state snapshots over repeated identical scenarios. Export telemetry after each run; compare repeated cycles for monotonic state or event growth. Keep browser/device/runtime figures separate from build, storage, and administrative measurements.

## Continuation measurements — 2026-12-03

- Full and sparse production builds each emitted 541 files totaling 5,536,183 bytes. The continuation path/size/per-file-SHA-256 manifest digest was identical (`5429b1d6d2cae95685dd773c1e3fb4cdec3b2ab72462792b16cb2794acd61c75`). Wall times were 51.18 seconds full and 53.80 seconds sparse. These are build measurements, not runtime performance.
- BOT1 produced three real Edge sessions with 895 total REC1 events and zero dropped details; D11O produced 16 focused sessions with 3,133 events and zero dropped details. Requested BOT1 input duration was 25 seconds per session; measured whole-run wall time includes browser launch, capture, and export. These event totals are recorder volume, not frame rate or CPU load.
- The earlier BOT1/D11O sessions did not provide a controlled runtime performance benchmark, and no resource improvement is claimed.
- Node/npm/Python were the accepted `22.23.5` / `10.9.9` / `3.12.10` versions. Playwright `1.65.3` was installed only in an isolated Python 3.12.10 virtual environment outside the repository. Existing `three@0.179.1` and `vite@7.1.0` dependencies were reused from the qualified DEV-03D tree; no lockfile or project dependency change occurred.

## Continuation 2 browser observations — 2026-12-03

With Node `22.23.5` and npm `10.9.9`, the fresh full and sparse builds took 61.05 and 52.16 seconds, respectively. Both produced 541 files totaling 5,536,183 bytes and matched the accepted full/sparse manifests exactly by path, size, and per-file SHA-256. These build timings are not runtime performance measurements.

The state-aware runner captured existing FrameTruth callback timing and `performance.memory` from the Edge page. These are uncontrolled observations, not a benchmark:

| Run | Frames | Callback rate | Maximum callback gap | Gaps >250 ms | Final JS heap |
|---|---:|---:|---:|---:|---:|
| Natural route attempt, seed 4104 | 897 | 16.433 Hz | 2,681 ms | 5 | 62,057,997 bytes |
| Debug-assisted shelf attempt, seed 4107 | 419 | 10.231 Hz | 4,117.2 ms | 8 | 74,097,634 bytes |

Both runs used the development browser with automation, telemetry export, rendering, and startup overhead. The debug scenario also used an existing controlled-start shortcut. The long gaps are reported, not attributed to a specific subsystem. The recorded heap is JavaScript heap, not browser-process resident memory.

No process CPU or resident-memory profile, controller measurement, valid Silt launch, repeated interaction cycle, or state/event accumulation comparison was collected. The browser build label was `HC-031W1`, not the authorized `HC-SILT-DEV03C` contract build, so these measurements cannot be used to qualify the current contract or claim headroom/improvement.
