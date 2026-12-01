# DD-01.2 — Measurement and coordinate standards
Proposed; no runtime release. Parent DD-01.1 v0.1.
## Quantities
Lw world length, Ts simulation time, Mr reference mass, E* energy accounting: provisional pending MF references. No SI calibration or conversion between E*, mechanical work and normalized reserve authorized. Force Mr Lw/Ts^2, work Mr Lw^2/Ts^2. Angles explicitly deg or rad. Frequency cycles/Ts unless physical seconds established. Normalized values declare bounds and denominator. Musical clocks declare meter, tempo and phase separately from simulation and wall clocks.
## Frames
F-W world, F-R region, F-C Core, F-P component, F-S surface, F-V view. Documentation IDs, not runtime owners. Declare origin, basis, handedness, axis directions, parent, transform direction, scale, time/configuration and source. Points use translation; directions do not. Surface normals require inverse-transpose transformation for nonuniform scaling and normalization. No assumed runtime axis mapping. View is presentation only. Record frame validity across transitions and remounts.
## Scale
NTS for concepts and schematics; normalized views declare denominator; dimensioned views declare model units and scale. Print ratio only with calibrated output physical size. Digital zoom is not model scale. Label exaggerated details. Never measure NTS. Example diameter 2.00 Lw at 1:2, 1:1, 2:1 illustrative only.
## Dimension record
ID, quantity, nominal, unit, frame, datum, configuration, tolerance type/value, authority revision, verification method. Unknown tolerance TBD not zero. Distinguish visual, collision, contact, support and attachment boundaries. Separate solver tolerance, design clearance, display precision and measurement uncertainty. No default rounding for settlement. Record interval, step and clock for dynamic dimensions.
## Acceptance
Verify invariant model dimension at multiple display scales; frame round-trip for points/directions and normals; unit consistency; explicit unresolved values; no camera-derived physical authority. Proposed tests, not executed runtime tests. DD-01.1 monochrome anatomy and functional schematic checks remain pending. Preserve DD-00 identifiers and qualification history.
