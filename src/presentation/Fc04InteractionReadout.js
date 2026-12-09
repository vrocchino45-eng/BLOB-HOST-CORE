import { readInteractionStep, sameInteractionMount } from "../interaction/InteractionControl.js";

export const FC04_READOUT_SCHEMA = "blob.fc04.interaction-readout.v1";

const MIRROR_CELL = "CELL_ACT_V_MIRROR_001";
const TABS_BY_FAMILY = { host: "Host", core: "Core", view: "View", relationships: "Relationships" };
const vector = value => Array.isArray(value) && value.length === 3 && value.every(Number.isFinite);
const sameStep = (a, b) => sameInteractionMount(a, b) && a.frame === b.frame && a.substep === b.substep;
const sameUnit = (a, b) => Boolean(a && b && typeof a.unitId === "string" && Number.isSafeInteger(a.generation)
  && a.unitId === b.unitId && a.generation === b.generation);
const opposition = motion => vector(motion?.startVelocity) && vector(motion?.environmentalVelocityDelta)
  && motion.startVelocity.reduce((sum, v, axis) => sum + v * motion.environmentalVelocityDelta[axis], 0) < -1e-6;

export function deriveFc04InteractionReadout(frame = {}) {
  const step = readInteractionStep(frame);
  const states = frame.targeting;
  const selected = states?.interactionSelection;
  const selection = selected?.available && sameStep(selected.step, step) ? selected.selectedId : null;
  const sample = frame.interactionMaterial;
  const material = sample?.active && sameStep(sample.step, step) ? sample : null;
  const held = material?.selection?.held?.custody === "grip" ? material.selection.held : null;
  const aim = states?.interactionAim;
  const origin = material?.selection?.aimOrigin;
  const liveAim = aim?.space === "world" && sameStep(aim, step) && sameUnit(aim, held)
    && origin?.space === "world" && vector(origin.position) && vector(aim.direction)
    && Math.abs(Math.hypot(...aim.direction) - 1) < 1e-6 ? { origin: origin.position, direction: aim.direction } : null;
  const intent = held ? material?.intent : null;
  const charge = intent?.chargeProgress01;
  const placement = material?.placement;
  const localContact = held && material?.contact?.heldId === held.unitId ? material.contact : null;
  const contact = localContact?.inContact === true ? localContact : null;
  const decisions = material?.receipts?.decisions ?? [];
  const recent = decision => sameInteractionMount(decision.step, step)
    && decision.step.frame <= step.frame && (decision.step.frame < step.frame || decision.step.substep <= step.substep)
    && material.siltElapsedSeconds >= decision.siltElapsedSeconds
    && material.siltElapsedSeconds - decision.siltElapsedSeconds <= 0.8;
  const accepted = decisions.findLast(d => d.kind === "silt-trajectory" && d.outcome === "released-with-trajectory"
    && d.launch && recent(d) && sameStep(d.launch, d.step));
  const launched = !held ? accepted?.launch ?? null : null;
  const fromLaunch = sample => sameUnit(sample, launched) && Number.isSafeInteger(launched.releaseSequence)
    && sample.releaseSequence === launched.releaseSequence;
  const moving = material?.freeMotion?.find(m => sameStep(m, step) && fromLaunch(m));
  const attempts = material?.receipts?.attempts ?? [];
  const rejection = attempts.findLast(a => sameStep(a, step))
    ?? (intent?.launchAttempted && intent.launchRejection ? { reason: intent.launchRejection, outcome: "rejected" } : null);
  const recovery = held && sameUnit(held, accepted?.launch);
  const surfaceContact = (material?.receipts?.contacts ?? []).findLast(c => fromLaunch(c)
    && sameInteractionMount(c, step) && c.frame === step.frame && c.substep <= step.substep);
  const actualMotion = held && material.heldMotion?.netDistance > 1e-6 ? "moving"
    : moving ? "free" : "stationary";
  let outcome = "none";
  if (rejection?.outcome === "rejected") outcome = "rejected";
  else if (recovery) outcome = "recovered";
  else if (contact?.braced) outcome = "braced";
  else if (contact || surfaceContact) outcome = "contact";
  else if (opposition(moving)) outcome = "resisted";
  else if (moving) outcome = "released-no-contact-yet";
  else if (launched) outcome = "released";
  else if (placement?.unitId) outcome = "seated";
  else if (held) outcome = "held";
  else if (selection) outcome = "selected";
  return {
    schema: FC04_READOUT_SCHEMA, act: resolveFc04Act(frame), selection,
    custody: held ? "held" : placement?.unitId ? "seated" : "none",
    heldUnitId: held?.unitId ?? null, aim: liveAim,
    chargeProgress01: Number.isFinite(charge) ? Math.min(1, Math.max(0, charge)) : 0,
    launchReady: Boolean(liveAim && intent?.launchReady),
    launchedUnitId: launched?.unitId ?? null,
    actualMotion, contact: contact ?? surfaceContact ?? null, imprintVisible: localContact?.imprinted === true,
    placement: placement?.unitId ? placement : null,
    rejectionReason: rejection?.outcome === "rejected" ? rejection.reason : null,
    outcome, authority: "read-only", owner: "Fc04InteractionReadout"
  };
}

export function resolveFc04Act(frame = {}) {
  const mount = frame.firstSliceRuntimeMount;
  if (!mount || mount.activeRuntimeCellId !== frame.activeCellId) return "I";
  if (frame.activeCellId === MIRROR_CELL && frame.fc04VisualDevelopment?.actV?.active === true) return "V";
  return "I";
}

export function FC04TabFromDpad(input = {}) {
  const entry = input.interactionControl?.menuEntry;
  if (entry) return TABS_BY_FAMILY[entry] ?? null;
  if (input.menuUpPressed) return "Host";
  if (input.menuDownPressed) return "Core";
  if (input.menuLeftPressed) return "View";
  if (input.menuRightPressed) return "Relationships";
  return null;
}
