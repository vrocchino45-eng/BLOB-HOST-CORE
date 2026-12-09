// Shared identity for a command issued in the active, mounted world.
export function readInteractionStep(frame) {
  const mount = frame.firstSliceRuntimeMount;
  const hostId = frame.activeHostId;
  const cellId = frame.activeCellId;
  const step = { hostId, cellId, mountSequence: mount?.mountSequence,
    frame: frame.frame, substep: frame.runtimeSimulationSubstepIndex ?? 0 };
  if (!hostId || hostId === 'none' || !cellId || mount?.activeRuntimeCellId !== cellId
    || ![step.mountSequence, step.frame, step.substep].every(value => Number.isSafeInteger(value) && value >= 0)) return null;
  return step;
}

export function sameInteractionMount(a, b) {
  return Boolean(a && b && a.hostId === b.hostId && a.cellId === b.cellId && a.mountSequence === b.mountSequence);
}

export function sameInteractionGrip(a, b) {
  return sameInteractionMount(a, b) && a.unitId === b.unitId && a.generation === b.generation;
}

// Input and targeting run before the mounted material owner each step.
export function readInteractionGrip(frame) {
  const current = readInteractionStep(frame);
  const material = frame.interactionMaterial;
  const held = material?.selection?.held;
  if (!current || !material?.active || !sameInteractionMount(current, material.step)
    || !Number.isSafeInteger(material.step.frame) || material.step.frame > current.frame
    || (material.step.frame === current.frame && material.step.substep !== current.substep - 1)
    || current.frame - material.step.frame > 1
    || held?.custody !== 'grip' || !held.unitId || !Number.isSafeInteger(held.generation)) return null;
  return { ...current, unitId: held.unitId, generation: held.generation };
}
