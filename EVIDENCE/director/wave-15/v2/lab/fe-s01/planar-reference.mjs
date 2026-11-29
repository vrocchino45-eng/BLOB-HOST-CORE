function reject(reason, stock) { return { ok: false, reason, stock }; }
export function solvePlanar({ nodes, bars, fixed, loads }) {
  const count = nodes.length * 2;
  const stock = bars.reduce((sum, bar) => sum + bar.stock, 0);
  const stiffness = Array.from({ length: count }, () => Array(count).fill(0));
  const axes = [];
  if (!nodes.flat().every(Number.isFinite) || loads.length !== count || !loads.every(Number.isFinite) ||
      fixed.some(i => !Number.isInteger(i) || i < 0 || i >= count)) return reject('invalid-boundary', stock);
  for (const { a, b, EA, active = true } of bars) {
    const dx = nodes[b][0] - nodes[a][0], dy = nodes[b][1] - nodes[a][1];
    const length = Math.hypot(dx, dy);
    if (!(length > 0 && Number.isFinite(EA) && EA > 0)) return reject('invalid-bar', stock);
    if (!active) continue;
    const n = [-dx / length, -dy / length, dx / length, dy / length];
    const indices = [2 * a, 2 * a + 1, 2 * b, 2 * b + 1];
    const k = EA / length;
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) stiffness[indices[i]][indices[j]] += k * n[i] * n[j];
    }
    axes.push({ indices, n, k });
  }
  const free = Array.from({ length: count }, (_, i) => i).filter(i => !fixed.includes(i));
  const reduced = free.map(i => [...free.map(j => stiffness[i][j]), loads[i]]);
  for (let col = 0; col < free.length; col++) {
    let pivot = col;
    for (let row = col + 1; row < free.length; row++) {
      if (Math.abs(reduced[row][col]) > Math.abs(reduced[pivot][col])) pivot = row;
    }
    if (Math.abs(reduced[pivot][col]) <= 1e-9) return { ...reject('mechanism', stock), rank: col };
    [reduced[col], reduced[pivot]] = [reduced[pivot], reduced[col]];
    const divisor = reduced[col][col];
    reduced[col] = reduced[col].map(value => value / divisor);
    for (let row = 0; row < free.length; row++) {
      if (row === col) continue;
      const factor = reduced[row][col];
      reduced[row] = reduced[row].map((value, j) => value - factor * reduced[col][j]);
    }
  }
  const displacement = Array(count).fill(0);
  free.forEach((i, row) => { displacement[i] = reduced[row][free.length]; });
  if (Math.max(...displacement.map(Math.abs)) > 0.02) return reject('linear-bound', stock);
  const dot = (a, b) => a.reduce((sum, x, i) => sum + x * b[i], 0);
  const reactions = stiffness.map((row, i) => dot(row, displacement) - loads[i]);
  const forces = axes.map(({ indices, n, k }) => k * dot(n, indices.map(i => displacement[i])));
  return { ok: true, stock, rank: free.length, displacement, reactions, forces,
    strainEnergy: forces.reduce((sum, force, i) => sum + force ** 2 / (2 * axes[i].k), 0),
    rampWork: dot(loads, displacement) / 2,
    supportWork: fixed.reduce((sum, i) => sum + reactions[i] * displacement[i], 0) };
}
export function triangle(complete, fx = 0, fy = -1) {
  return { nodes: [[0, 0], [2, 0], [1, 1]], fixed: [0, 1, 3],
    loads: [0, 0, 0, 0, fx, fy], bars: [
      { a: 0, b: 2, EA: 1000, stock: 1 }, { a: 1, b: 2, EA: 1000, stock: 1 },
      { a: 0, b: 1, EA: 1000, stock: 1, active: complete }
    ] };
}
