import test from 'node:test';
import assert from 'node:assert/strict';
import {createPathwayFixture} from './fl-i01-pathway.mjs';
import {freshSeries, connected} from './fl-i01-fixtures.mjs';

function setup(change = spec => spec) {
  const spec = freshSeries();
  change(spec);
  return createPathwayFixture(spec);
}
const sample = (run, step = 1, dt = 0.5, links = connected) => run.evaluate({step, dt, links});
const close = (actual, expected) => assert.ok(Math.abs(actual - expected) <= 1e-10 * Math.max(1, Math.abs(expected)), `${actual} vs ${expected}`);
function equivalent(a, b) {
  for (const key of ['sourceQuantity', 'sourceEnergy', 'receiverQuantity', 'receiverEnergy', 'dissipatedEnergy']) close(a[key], b[key]);
}
function accounted(report) {
  close(report.debited, report.accepted + report.loss);
  close(report.loss, [...report.bulkLoss, ...report.interfaceLoss].reduce((a, b) => a + b));
  assert.ok(report.loss >= 0);
}

test('connected series debits and delivers once, with separate bulk and interface loss', () => {
  const run = setup().open();
  assert.deepEqual(run.describe(), {compatible:true, bulk:[0.5,2], contact:[0.5,0.5,0.5], resistance:4, drive:4, elementIds:['specimen-a','specimen-b']});
  const r = sample(run);
  assert.equal(r.reason, 'accepted');
  close(r.current, 1); close(r.activeTime, 0.5); close(r.quantity, 0.5);
  close(r.debited, 3); close(r.accepted, 1); close(r.loss, 2);
  assert.deepEqual(r.bulkLoss, [0.25, 1]);
  assert.deepEqual(r.interfaceLoss, [0.25, 0.25, 0.25]);
  close(r.state.sourceQuantity,9.5); close(r.state.sourceEnergy,57);
  close(r.state.receiverQuantity,0.5); close(r.state.receiverEnergy,1);
  accounted(r);
});

test('a conductivity-only material comparison changes throughput and maintains energy attribution', () => {
  const standard = setup().open(), changed = setup(s => {s.elements[1].conductivity = 4;}).open();
  assert.deepEqual(standard.describe().elementIds, changed.describe().elementIds);
  const r = sample(changed);
  close(r.current,1.6); close(r.quantity,0.8);
  assert.ok(r.quantity > sample(standard).quantity); accounted(r);
});

test('each interrupted interface blocks transfer and recontact never catches up open time', () => {
  const run = setup().open();
  const first = sample(run);
  for (let i = 0; i < 3; i++) {
    const links = [...connected];
    links[i] = false;
    const result = sample(run, 2+i, 0.5, links);
    assert.equal(result.reason,'open');
    assert.equal(result.current,0);
    equivalent(first.state,result.state);
    accounted(result);
  }
  const reopened = sample(run,5);
  close(reopened.quantity, 0.5); close(reopened.state.receiverQuantity,1);
});

test('mismatched ports isolate a geometrically connected representation', () => {
  const run = setup(s => {s.interfaces[1].from = 'other-port';}).open();
  const r = sample(run);
  assert.equal(r.reason,'incompatible');
  close(r.quantity,0); accounted(r);
});

test('quantity capacity limits accepted interval and saturates exactly once', () => {
  const run = setup(s => {s.receiver.quantityCapacity = 0.125;}).open();
  const r = sample(run);
  close(r.activeTime,0.125); close(r.quantity,0.125); close(r.debited,0.75);
  close(r.accepted,0.25); close(r.loss,0.5);
  const next = sample(run,2);
  assert.equal(next.reason,'full-receiver'); equivalent(r.state,next.state);
  accounted(r); accounted(next);
});

test('energy capacity limits delivery independently of quantity capacity', () => {
  const run = setup(s => {s.receiver.energyCapacity = 0.2;}).open();
  const r = sample(run);
  close(r.quantity,0.1); close(r.state.receiverEnergy,0.2); accounted(r);
  assert.equal(sample(run,2).reason,'full-receiver');
});

test('empty and budget-limited source debits never reach past available supply', () => {
  for (const key of ['energy','quantity']) {
    const empty = sample(setup(s => {s.source[key] = 0;}).open());
    assert.equal(empty.reason,'empty-source'); close(empty.debited,0);
  }
  const run = setup(s => {s.source.energy = 0.3;}).open();
  const r = sample(run);
  close(r.quantity,0.05); close(r.state.sourceEnergy,0); accounted(r);
  assert.equal(sample(run,2).reason,'empty-source');
});

test('equal potential and a reverse out-of-scope drive cannot create transfer', () => {
  for (const [potential,reason] of [[2,'equal-potential'],[1,'reverse-not-admitted']]) {
    const run = setup(s => {s.source.potential = potential;}).open();
    const before = run.snapshot(), r = sample(run);
    assert.equal(r.reason,reason); equivalent(before,r.state); accounted(r);
  }
});

test('invalid properties and duplicate identities cannot construct an owner', () => {
  for (const value of [NaN, -1, Infinity, 0]) {
    assert.throws(() => setup(s => {s.elements[0].conductivity = value;}),RangeError);
  }
  for (const path of [
    s => {s.interfaces[1].resistance = -1;},
    s => {s.source.energy = Infinity;},
    s => {s.receiver.quantityCapacity = -1;},
    s => {delete s.interfaces[1];},
    s => {s.elements[1].id = s.elements[0].id;}
  ]) assert.throws(() => setup(path),RangeError);
});

test('invalid, stale and skipped samples leave the owner and budgets unchanged', () => {
  const owner = setup(), run = owner.open();
  const initial = run.snapshot();
  for (const [step,dt,links] of [[2,0.5,connected],[1,NaN,connected],[1,-1,connected],[1,0.5,[true,1,true]],[1,0.5,[true,,true]]]) {
    assert.throws(() => sample(run,step,dt,links),RangeError);
    assert.deepEqual(run.snapshot(),initial);
  }
  const r = sample(run);
  assert.equal(owner.open(),run);
  assert.throws(() => sample(owner.open()),RangeError);
  assert.deepEqual(run.snapshot(),r.state);
});

test('repeatable evaluation and partitioned time preserve the settled budget', () => {
  const single = setup().open(), split = setup().open(), repeat = setup().open();
  assert.deepEqual(sample(single),sample(repeat));
  for (let i = 0; i < 5; i++) accounted(sample(split,i+1,0.1));
  equivalent(single.snapshot(),split.snapshot());
});

test('fixture and result are isolated from caller mutation or ordinary gameplay globals', () => {
  const spec = freshSeries(), fixture = createPathwayFixture(spec), run = fixture.open();
  spec.source.energy = 0; spec.elements[0].conductivity = 0;
  const view = run.describe(); view.bulk[0] = 100;
  const r = sample(run); close(r.current,1);
  r.state.sourceEnergy = 0;
  assert.equal(run.snapshot().sourceEnergy,57);
  assert.deepEqual(Object.keys(run.snapshot()).sort(),['dissipatedEnergy','id','receiverEnergy','receiverQuantity','sourceEnergy','sourceQuantity','step']);
});
