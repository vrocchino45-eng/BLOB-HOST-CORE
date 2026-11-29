// One prescribed axial fixture for an isolated attachment lifecycle.
const near = (a, b) => Math.abs(a - b) <= 1e-10 * Math.max(1, Math.abs(a), Math.abs(b));
const finite = x => Number.isFinite(x) && Math.abs(x) <= 1e6;
const requireValid = (condition, message) => {
  if (!condition) throw new RangeError(message);
};

export function createAxialAttachment(config) {
  const { specimens, length, reactionLimit } = structuredClone(config);
  requireValid(Array.isArray(specimens) && specimens.length === 2 && specimens.filter(Boolean).length === 2
    && specimens.every((part, index) => part?.id === ['silt-grain-01', 'silt-grain-02'][index]
      && Number.isSafeInteger(part.generation) && part.generation >= 0 && finite(part.mass) && part.mass >= 1e-6
      && finite(part.x) && finite(part.v)), 'Fixture identities, generation and bounded inertia required');
  requireValid(finite(length) && length > 0 && finite(reactionLimit) && reactionLimit > 0, 'Positive constraint limits required');

  let state = { sequence: 0, manipulation: true, connected: false, recovered: [], specimens, work: 0 };
  const snapshot = () => structuredClone(state);

  function apply({ sequence, operation, force, dt, id } = {}) {
    requireValid(Number.isSafeInteger(sequence) && sequence === state.sequence + 1, 'Expected next fixture sequence');
    const [a, b] = state.specimens;
    const next = snapshot();
    let result = { operation, reaction: 0, work: 0, kineticChange: 0, disposition: 'accepted' };

    switch (operation) {
      case 'establish':
        requireValid(state.manipulation && !state.connected && state.recovered.length === 0
          && near(b.x - a.x, length) && a.v === b.v, 'Separate alignment and common velocity must be established first');
        next.connected = true;
        break;
      case 'release-manipulation':
        requireValid(state.manipulation && state.connected, 'No active attached manipulation');
        next.manipulation = false;
        break;
      case 'load': {
        requireValid(state.connected && !state.manipulation && finite(force) && finite(dt) && dt > 0 && dt <= 0.5,
          'A retained constraint, finite force and supported interval are required');
        const acceleration = force / (a.mass + b.mass);
        const reaction = b.mass * acceleration;
        if (Math.abs(reaction) > reactionLimit) {
          next.connected = false;
          result.disposition = 'separated-before-overload';
          break;
        }
        const distance = a.v * dt + 0.5 * acceleration * dt ** 2;
        const velocity = a.v + acceleration * dt;
        const work = force * distance;
        const kineticChange = 0.5 * (a.mass + b.mass) * (velocity ** 2 - a.v ** 2);
        requireValid([distance, velocity, work, kineticChange, state.work + work, a.x + distance, b.x + distance].every(finite)
          && near(work, kineticChange) && near((b.x + distance) - (a.x + distance), length), 'Load exceeded the verified fixture envelope');
        next.specimens[0] = { ...a, x: a.x + distance, v: velocity };
        next.specimens[1] = { ...b, x: b.x + distance, v: velocity };
        next.work += work;
        result = { ...result, reaction, work, kineticChange };
        break;
      }
      case 'disconnect':
        requireValid(state.connected && !state.manipulation, 'No released attachment to disconnect');
        next.connected = false;
        break;
      case 'recover':
        requireValid(!state.connected && !state.manipulation
          && state.specimens.some(part => part.id === id) && !state.recovered.includes(id), 'One disconnected original specimen required');
        next.recovered.push(id);
        break;
      default:
        throw new RangeError('Unknown fixture operation');
    }
    next.sequence = sequence;
    state = next;
    return { ...result, state: snapshot() };
  }

  // Reopening the same mounted test fixture retains its local owner.
  const run = Object.freeze({ apply, snapshot });
  return Object.freeze({ open: () => run });
}
