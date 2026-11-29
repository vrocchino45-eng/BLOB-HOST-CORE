// PI07-N01 analytical reference for a single signed tangent.
// An external support prescribes the normal load for this interval.
export function slidingStep({ massA, massB, velocityA, velocityB, load, dt, friction, support, impact = false }) {
  const values = [massA,massB,velocityA,velocityB,load,dt,friction];
  if (!values.every(x => Number.isFinite(x) && Math.abs(x) <= 1e6)
      || massA < 1e-6 || massB < 1e-6 || load < 0 || dt < 1e-6 || dt > 1
      || friction < 0 || friction > 1 || typeof support !== 'boolean' || typeof impact !== 'boolean') {
    throw new RangeError('Invalid bounded analytical inputs');
  }
  const slip = velocityA - velocityB;
  const inverse = 1 / massA + 1 / massB;
  const cap = friction * load * dt;
  const eligible = support && !impact;
  const impulse = eligible ? Math.sign(slip) * Math.min(Math.abs(slip) / inverse, cap) : 0;
  const nextA = velocityA - impulse / massA;
  const nextB = velocityB + impulse / massB;
  const nextSlip = nextA - nextB;
  const loss = Math.max(0, (slip ** 2 - nextSlip ** 2) / (2 * inverse));
  return { nextA, nextB, nextSlip, impulse, cap, loss, eligible };
}
