// FL-I01 experiment. The production runtime does not import this module.
const MAX = 1e6;
const exactCount = (items, length) => Array.isArray(items) && items.length === length && items.filter(Boolean).length === length;
const bound = (value, low, high) => Number.isFinite(value) && value >= low && value <= high;
const name = value => typeof value === 'string' && /^[a-z][a-z0-9-]{1,47}$/.test(value);

function requireValid(condition, reason) {
  if (!condition) throw new RangeError(reason);
}

function readPath(spec) {
  requireValid(name(spec?.id) && exactCount(spec.elements, 2) && exactCount(spec.interfaces, 3), 'Two elements and three interfaces required');
  const { source, receiver } = spec;
  requireValid([source, receiver].every(port => name(port?.id) && name(port.socket)), 'Invalid ports');
  requireValid(spec.elements.every(element =>
    name(element.id) && name(element.input) && name(element.output)
    && [element.length, element.area, element.conductivity].every(value => bound(value, 1e-6, MAX))), 'Invalid material property');
  requireValid(new Set([source.id, receiver.id, ...spec.elements.map(element => element.id)]).size === 4, 'Distinct identities required');
  requireValid([source, receiver].every(port => bound(port.potential, 0, MAX))
    && bound(source.quantity, 0, MAX) && bound(source.energy, 0, MAX)
    && bound(receiver.quantityCapacity, 0, MAX) && bound(receiver.energyCapacity, 0, MAX), 'Invalid port budgets');
  requireValid(spec.interfaces.every(link => name(link.from) && name(link.to)
    && bound(link.resistance, 0, MAX)), 'Invalid interface');
  const [first, second] = spec.elements;
  const socketPairs = [[source.socket, first.input], [first.output, second.input], [second.output, receiver.socket]];
  const compatible = spec.interfaces.every((link, i) => link.from === socketPairs[i][0] && link.to === socketPairs[i][1]);
  const bulk = spec.elements.map(element => element.length / (element.area * element.conductivity));
  const contact = spec.interfaces.map(link => link.resistance);
  const resistance = [...bulk, ...contact].reduce((sum, value) => sum + value, 0);
  requireValid(bound(resistance, 1e-8, MAX), 'Outside admitted resistance envelope');
  const drive = source.potential - receiver.potential;
  requireValid(drive <= 0 || bound(drive / resistance, 1e-10, MAX), 'Outside admitted steady current envelope');
  return { compatible, bulk, contact, resistance, drive };
}

/**
 * Supplies and accepts a provisional quantity under fixed port potentials.
 * A capacity-limited step transfers for a shorter active interval at the
 * same admitted current. Only this same-session fixture owns its budgets.
 */
export function createPathwayFixture(specification) {
  const spec = structuredClone(specification);
  const path = readPath(spec);
  const { source, receiver } = spec;
  let state = {
    step: 0, sourceQuantity: source.quantity, sourceEnergy: source.energy,
    receiverQuantity: 0, receiverEnergy: 0, dissipatedEnergy: 0
  };
  const snapshot = () => ({ id: spec.id, ...state });
  const describe = () => ({ ...structuredClone(path), elementIds: spec.elements.map(element => element.id) });

  function evaluate({ step, dt, links } = {}) {
    requireValid(Number.isSafeInteger(step) && step === state.step + 1, 'Stale or out-of-sequence step');
    requireValid(bound(dt, 1e-6, 1) && Array.isArray(links) && links.length === 3
      && [0, 1, 2].every(index => typeof links[index] === 'boolean'), 'Invalid interval or contact flags');
    const current = path.drive > 0 ? path.drive / path.resistance : 0;
    let reason = 'accepted';
    if (!path.compatible) reason = 'incompatible';
    else if (links.includes(false)) reason = 'open';
    else if (path.drive <= 0) reason = path.drive === 0 ? 'equal-potential' : 'reverse-not-admitted';
    else if (state.sourceQuantity === 0 || state.sourceEnergy === 0) reason = 'empty-source';
    const remainingQuantity = Math.max(0, receiver.quantityCapacity - state.receiverQuantity);
    const remainingEnergy = Math.max(0, receiver.energyCapacity - state.receiverEnergy);
    const budgetLimited = potential => potential > 0 ? remainingEnergy / potential : Infinity;
    const quantity = reason === 'accepted'
      ? Math.min(current * dt, state.sourceQuantity, state.sourceEnergy / source.potential,
        remainingQuantity, budgetLimited(receiver.potential))
      : 0;
    if (reason === 'accepted' && quantity === 0) reason = 'full-receiver';
    const activeTime = quantity > 0 ? quantity / current : 0;
    const debited = quantity * source.potential;
    const accepted = quantity * receiver.potential;
    const distribute = resistances => resistances.map(resistance => (quantity * current) * resistance);
    const bulkLoss = distribute(path.bulk);
    const interfaceLoss = distribute(path.contact);
    const loss = [...bulkLoss, ...interfaceLoss].reduce((sum, value) => sum + value, 0);
    const tolerance = 1e-10 * Math.max(1, debited);
    if (![quantity, activeTime, debited, accepted, loss].every(Number.isFinite)
      || debited > state.sourceEnergy + tolerance || accepted > remainingEnergy + tolerance
      || Math.abs(debited - accepted - loss) > tolerance) {
      throw new RangeError('Unbalanced settlement');
    }
    state = {
      step, sourceQuantity: Math.max(0, state.sourceQuantity - quantity),
      sourceEnergy: Math.max(0, state.sourceEnergy - debited),
      receiverQuantity: Math.min(receiver.quantityCapacity, state.receiverQuantity + quantity),
      receiverEnergy: Math.min(receiver.energyCapacity, state.receiverEnergy + accepted),
      dissipatedEnergy: state.dissipatedEnergy + loss
    };
    return { id: spec.id + '/' + step, reason, quantity, current: quantity > 0 ? current : 0,
      activeTime, debited, accepted, loss, bulkLoss, interfaceLoss, state: snapshot() };
  }
  const run = Object.freeze({ describe, snapshot, evaluate });
  // Re-opening an existing fixture retains the owner and its step watermark.
  return Object.freeze({ open: () => run });
}
