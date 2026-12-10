# FC04-I-V — Act Classification Correction

**Integrated foundation:** FC04-I `1f182149471efa93d1ef1ae4f27dae98eff3b2f3`

**Runtime:** `fb2c1baef8b052101dc887791c07ccf78c7577ba`

## Correction

All runtime regions from normal opening through Aperture belong to Act I:

- Surface Wake;
- Scar / Guide Threshold;
- Hub;
- Grave;
- Vascular;
- Silt;
- Comb;
- Aperture Fields.

These region identities remain separate from Act membership. Their engineering
and art can supply material for later Acts, but they do not move into Acts
II–IV.

## Implemented correction

- `resolveFc04Act()` now returns Act I for every mounted Act I region;
- an authorized `CELL_ACT_V_MIRROR_001` mount is the only presentation
  state that resolves Act V;
- the in-world HUD title now prefixes `ACT I //` for every Act I region;
- visual hierarchy no longer activates an Act III tonal root for Silt;
- later-Act visual metadata is retained as `gated_development_space`;
- the D-pad menu remains four shared families;
- Act I, Act V and region identity remain distinct in readout and telemetry.

## Evidence

- 7/7 direct FC04 Act/presentation tests passed.
- 11/11 focused integrated FC04 presentation and mounted-Silt tests passed.
- 187 modules built successfully.
- Runtime captures verify Act I normal startup, all four menu families,
  small viewport, mounted Silt and Silt charge state.

## Remaining

Act II–IV remain gated development spaces. Act V remains a presentation
gate until an ordinary source-authored mount, real material/contact authority,
return and mount lifecycle exist. No human playtest or production merge.
