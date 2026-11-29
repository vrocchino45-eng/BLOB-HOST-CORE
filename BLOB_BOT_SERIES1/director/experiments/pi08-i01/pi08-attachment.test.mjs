import assert from 'node:assert/strict';
import test from 'node:test';
import {createAxialAttachment} from './pi08-attachment.mjs';
import {config,tape} from './pi08-fixture.mjs';

const close = (a,b) => assert.ok(Math.abs(a-b) < 1e-10, a+' != '+b);
const start = () => {
  const fixture=createAxialAttachment(config()),run=fixture.open();
  run.apply({sequence:1,operation:'establish'});
  run.apply({sequence:2,operation:'release-manipulation'});
  return {fixture,run};
};
test('intentional aligned attachment persists after temporary manipulation releases',()=>{
  const {states}=tape();
  assert.equal(states[0].state.connected,true);
  assert.equal(states[1].state.manipulation,false);
  assert.equal(states[1].state.connected,true);
});
test('supported load moves both specimens and accounts reaction and signed work',()=>{
  const {states}=tape(), first=states[2], second=states[3];
  close(first.reaction,3);close(first.work,0.5);close(first.kineticChange,0.5);
  close(first.state.specimens[0].x,0.125);close(first.state.specimens[1].x,0.245);
  close(second.reaction,-1.5);close(second.work,second.kineticChange);
  close(second.state.specimens[0].v,0.25);close(second.state.specimens[1].v,0.25);
});
test('intentional disconnect leaves pose and velocity continuous and retains both original identities',()=>{
  const {initial,states}=tape(), [loaded,disconnected,recovered]=[states[3],states[4],states.at(-1)];
  assert.equal(disconnected.state.connected,false);
  assert.deepEqual(disconnected.state.specimens,loaded.state.specimens);
  assert.deepEqual(recovered.state.specimens.map(s=>s.id),initial.specimens.map(s=>s.id));
  assert.deepEqual(recovered.state.specimens.map(s=>s.generation),initial.specimens.map(s=>s.generation));
  assert.deepEqual(recovered.state.recovered,initial.specimens.map(s=>s.id));
});
test('overload disconnects before unsupported force performs work',()=>{
  const {run}=start(), before=run.snapshot();
  const overloaded=run.apply({sequence:3,operation:'load',force:8,dt:0.5});
  assert.equal(overloaded.disposition,'separated-before-overload');assert.equal(overloaded.state.connected,false);
  assert.equal(overloaded.work,0);assert.deepEqual(overloaded.state.specimens,before.specimens);
});
test('bad alignment, different approach velocity and foreign or duplicate specimen reject',()=>{
  for(const edit of [s=>s.specimens[1].x+=0.01,s=>s.specimens[1].v=0.2]){
    const spec=config();edit(spec);
    const run=createAxialAttachment(spec).open();
    assert.throws(()=>run.apply({sequence:1,operation:'establish'}),RangeError);
    assert.equal(run.snapshot().sequence,0);
  }
  for(const id of ['other','silt-grain-01']){
    const spec=config();spec.specimens[1].id=id;
    assert.throws(()=>createAxialAttachment(spec),RangeError);
  }
});
test('nonfinite input, invalid interval, skipped or duplicated steps leave budgets unchanged',()=>{
  const {run}=start(), last=run.snapshot();
  for(const patch of [{sequence:2},{sequence:4},{dt:0},{dt:0.6},{force:Infinity},{force:NaN}]){
    assert.throws(()=>run.apply({sequence:3,operation:'load',force:4,dt:0.5,...patch}),RangeError);
    assert.deepEqual(run.snapshot(),last);
  }
});
test('partitioned load keeps equivalent mechanics and reopens the same retained owner',()=>{
  const {run,fixture}=start(), {run: control}=start();
  const one=run.apply({sequence:3,operation:'load',force:4,dt:0.5});
  control.apply({sequence:3,operation:'load',force:4,dt:0.25});
  const two=control.apply({sequence:4,operation:'load',force:4,dt:0.25});
  for(const [i,a] of one.state.specimens.entries()){
    close(a.x,two.state.specimens[i].x);close(a.v,two.state.specimens[i].v);
  }
  close(one.state.work,two.state.work);
  assert.equal(fixture.open(),run);assert.deepEqual(fixture.open().snapshot(),one.state);
});
test('release cannot acquire a foreign identity or produce a second recovery',()=>{
  const {run}=start();
  assert.throws(()=>run.apply({sequence:3,operation:'recover',id:'silt-grain-01'}),RangeError);
  run.apply({sequence:3,operation:'disconnect'});
  assert.throws(()=>run.apply({sequence:4,operation:'recover',id:'silt-grain-03'}),RangeError);
  run.apply({sequence:4,operation:'recover',id:'silt-grain-01'});
  assert.throws(()=>run.apply({sequence:5,operation:'recover',id:'silt-grain-01'}),RangeError);
  assert.deepEqual(run.snapshot().recovered,['silt-grain-01']);
  assert.deepEqual(tape(),tape());
});
