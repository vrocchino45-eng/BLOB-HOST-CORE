# DEV-04A resource observations

## Runtime observation

No game session ran. There are no DEV-04A measurements for frame time, CPU, process memory, long frames, state accumulation, entity/event counts, or session stability. The missing dependency prevented both the authored-route harness and production build from starting. No optimization or resource improvement is claimed.

## Existing instrumentation available for a later authorized run

- `SystemRegistry` samples per-system elapsed time every 60 frames. It also emits qualifying hitch observations when raw frame delta is at least 120 ms, with a 30-frame cooldown; the slow-system threshold is 2 ms.
- `SessionTelemetrySystem` supports Shift+T JSON export and Shift+M manual markers, with movement samples, periodic Core snapshots, and Silt/flow observer state.
- These are instrumentation capabilities only. No DEV-04A export, timing series, CPU/memory profile, or session data was produced.

## Build/workspace figures (not runtime performance)

- The accepted DEV-03D full/sparse builds each emitted 541 files totaling 5,536,183 bytes, with matching file-list SHA-256 `311a1da4720d91e9003a8fcffc394a1046c5a06948a42fe7c4895ded0059d0c8`.
- Accepted build durations were approximately 97,343 ms full and 54,661 ms sparse. They are prior wall-clock observations, not a controlled comparison and not game frame timing.
- The DEV-04A fresh build was blocked before Vite started. Workspace size, lockfile size, build duration, and AI/session usage are not substitutes for runtime CPU or memory measurements.

## Required evidence if a later run is authorized

Record timestamped per-system/frame timing, qualifying hitches, process CPU and resident memory, entity/event counts, and start/end state snapshots over repeated identical scenarios. Export telemetry after each run; compare repeated cycles for monotonic state or event growth. Keep browser/device/runtime figures separate from build, storage, and administrative measurements.
