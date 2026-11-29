# CX01-A native drift measurements

Matched staged release identities and native controller routing. The Core starts from the same prescribed Shelf pose and balanced preparation. The 108 held samples span 1.8 Ts, followed by 0.2 Ts released. Movement and scheduler owners are native. Inputs use the standard gamepad mapping. The no-RT control runs neutral LT for the same acquisition interval. No persistent lock or drag toggle is present.

| Test | Relative drift Lw | Peak speed Lw/Ts | Reference current accepted steps | Max environment acceleration Lw/Ts² | Reserve charged |
| --- | ---: | ---: | ---: | ---: | ---: |
| neutral-flow | 0.2263 | 0.1268 | 108/108 | 0.0478 | 0.0096 |
| neutral-no-flow | 0.2263 | 0.1268 | 0/108 | 0.0478 | 0.0000 |
| outward-correct-release | 0.2882 | 1.3028 | 72/108 | 0.0478 | 0.0065 |
| camera-look-only | 0.2263 | 0.1268 | 108/108 | 0.0478 | 0.0096 |

Fluid advection and damping relative to fluid slip continue under zero steering. The no-RT control measures this independently from Shelf acceptance. Compare actual input acceleration, not pad state alone. Drift, finite settling, accepted current and reserve are separate. No positive current after release, no Q loss or receipt/progression delta. Rendered nearby grain positions are reported separately from living-cycle activity. No claims about mobile sediment under populated conditions.

Settling is the first qualifying 0.25 Ts run at or below 0.05 Lw/Ts. A null observation means no settling within the measured held window. The correction overshoot is measured along the native outward excursion axis. The look-only test moved the camera while movement intent remained neutral. The data does not establish unassisted acquisition or physical-controller feel.

[Summary](CX01-measurements.json) · [Per-step diagnostics](CX01-timeline.json) · [Controller and CX02 contracts](CX01-A.md)
