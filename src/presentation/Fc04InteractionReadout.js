export const FC04_READOUT_SCHEMA = "blob.fc04.interaction-readout.v1";

export function deriveFc04InteractionReadout(frameState = {}) {
  const targeting = frameState.targeting ?? {};
  const silt = frameState.siltPressureRoute?.materialInteraction ?? null;
  const held = silt?.selection?.held ?? null;
  const target = silt?.selection?.targeted ?? targeting.selectedObject ?? null;
  const intent = silt?.intent ?? null;
  const heldMotion = silt?.heldMotion ?? null;
  const freeMotion = Array.isArray(silt?.freeMotion) ? silt.freeMotion : [];
  const contact = silt?.contact ?? null;
  const placement = silt?.placement ?? null;
  const chargeProgress = intent?.chargeProgress01;
  const launchReady = intent?.launchReady === true;
  const launchAttempted = intent?.launchAttempted === true;
  const actualMotion = heldMotion?.netDistance > 1e-6
    ? "moving"
    : freeMotion.length > 0
      ? "free"
      : "stationary";
  const custody = held ? "held" : placement?.unitId ? "seated" : "none";
  const outcome = launchAttempted
    ? launchReady
      ? "release-authorized"
      : "release-rejected"
    : contact?.braced
      ? "braced"
      : contact?.imprinted
        ? "imprinted"
        : freeMotion.some(motion => motion.outcome === "native-opposition")
          ? "opposed"
          : held
            ? "held"
            : target
              ? "selected"
              : "none";

  return {
    schema: FC04_READOUT_SCHEMA,
    act: resolveFc04Act(frameState),
    selection: held?.unitId ?? target?.unitId ?? target?.id ?? targeting.relationshipTargetId ?? null,
    custody,
    heldUnitId: held?.unitId ?? null,
    targetLabel: held?.unitId ? "Held material" : target ? "Selected material" : "No target",
    chargeProgress01: Number.isFinite(chargeProgress) ? Math.max(0, Math.min(1, chargeProgress)) : 0,
    launchReady,
    intendedDirection: intent?.direction ?? null,
    actualMotion,
    contact: contact ? {
      braced: contact.braced === true,
      imprinted: contact.imprinted === true,
      position: contact.position ?? null
    } : null,
    placement: placement?.unitId ? {
      unitId: placement.unitId,
      siteId: placement.siteId ?? null
    } : null,
    outcome,
    authority: "read-only",
    owner: "Fc04InteractionReadout"
  };
}

export function resolveFc04Act(frameState = {}) {
  const cellId = frameState.activeCellId ?? "none";
  if (frameState.fc04VisualDevelopment?.actV?.active === true
      && cellId === "CELL_ACT_V_MIRROR_001") return "V";
  if (cellId === "CELL_APERTURE_FIELDS_ARRIVAL_001"
      || cellId === "CELL_COMB_THRESHOLD_FILTER_001") return "IV";
  if (cellId === "CELL_GRAVE_MEMORY_RESIDUE_BED_001"
      || cellId === "CELL_VASCULAR_RHYTHM_ROUTE_001"
      || cellId === "CELL_SILT_PRESSURE_ROUTE_001") return "III";
  if (frameState.apertureFieldsArrival?.active
      || frameState.signalPlainEcology?.active
      || frameState.gatheringGroundAlive?.active
      || frameState.membraneRidgeGameplay?.active) return "II";
  return "I";
}

export function FC04TabFromDpad(input = {}) {
  if (input.menuUpPressed) return "Host";
  if (input.menuDownPressed) return "Core";
  if (input.menuLeftPressed) return "View";
  if (input.menuRightPressed) return "Relationships";
  return null;
}
