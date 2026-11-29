import test from 'node:test';
import assert from 'node:assert/strict';
import { solvePlanar, triangle } from './planar-reference.mjs';
const near = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-11, String(actual));
test('only loop closure differs and inactive material stock remains accounted for', () => {
  const open = triangle(false), closed = triangle(true);
  assert.deepEqual({ ...open, bars: closed.bars }, closed);
  assert.deepEqual(open.bars.slice(0, 2), closed.bars.slice(0, 2));
  assert.deepEqual({ ...open.bars[2], active: true }, closed.bars[2]);
  const a = solvePlanar(open), b = solvePlanar(closed);
  assert.deepEqual(a, { ok: false, reason: 'mechanism', stock: 3, rank: 2 });
  assert.ok(b.ok); assert.equal(b.stock, 3); assert.equal(b.rank, 3);
});
test('independent force and moment balance under vertical and lateral loads', () => {
  for (const [fx, fy] of [[0, -1], [.4, -1]]) {
    const result = solvePlanar(triangle(true, fx, fy));
    const right = -(fy - fx) / 2;
    near(result.reactions[0], -fx); near(result.reactions[1], -fy - right);
    near(result.reactions[3], right);
    for (const i of [2, 4, 5]) near(result.reactions[i], 0);
  }
});
test('member forces, elastic work, and fixed-support work are accountable', () => {
  const result = solvePlanar(triangle(true));
  near(result.forces[0], -Math.SQRT1_2); near(result.forces[1], -Math.SQRT1_2);
  near(result.forces[2], .5); near(result.rampWork, result.strainEnergy);
  assert.ok(result.strainEnergy > 0); near(result.supportWork, 0);
  const twice = solvePlanar(triangle(true, 0, -2));
  for (let i = 0; i < 6; i++) near(twice.displacement[i], 2 * result.displacement[i]);
  near(twice.strainEnergy, 4 * result.strainEnergy);
});
test('rejects unsupported equilibrium and loads outside the linear range', () => {
  assert.equal(solvePlanar(triangle(false, 0, 0)).reason, 'mechanism');
  assert.equal(solvePlanar(triangle(true, 0, -1000)).reason, 'linear-bound');
  assert.equal(solvePlanar({ ...triangle(true), fixed: [0, 0, 14] }).reason, 'invalid-boundary');
});

test('matched load reversal retains stock and support, with reversible elastic work', () => {
  const cycle = [[0, 0], [.4, -1], [0, 0], [-.4, 1], [0, 0]];
  const closed = cycle.map(([fx, fy]) => {
    const a = triangle(false, fx, fy), b = triangle(true, fx, fy);
    assert.deepEqual(a.loads, b.loads);
    assert.deepEqual(a.fixed, b.fixed);
    assert.equal(solvePlanar(a).reason, 'mechanism');
    const state = solvePlanar(b);
    assert.ok(state.ok);
    near(state.supportWork, 0);
    near(state.rampWork, state.strainEnergy);
    return state;
  });
  for (const i of [0, 2, 4]) near(closed[i].strainEnergy, 0);
  closed[1].displacement.forEach((v, i) => near(v, -closed[3].displacement[i]));
  near(closed[1].strainEnergy, closed[3].strainEnergy);
});
