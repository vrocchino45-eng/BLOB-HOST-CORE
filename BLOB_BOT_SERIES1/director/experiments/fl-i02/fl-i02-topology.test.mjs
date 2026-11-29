import test from 'node:test';
import assert from 'node:assert/strict';
import {createPathwayFixture} from '../fl-i01/fl-i01-pathway.mjs';
import {freshSeries} from '../fl-i01/fl-i01-fixtures.mjs';
import {createTopologyFixture} from './fl-i02-topology.mjs';
import {config,tape} from './fl-i02-fixtures.mjs';

const yes=[true,true,true], closed=(n=2)=>Array.from({length:n},()=>[...yes]);
const fixture=(edit=()=>{},n=2)=>{const s=config(n);edit(s);return createTopologyFixture(s);};
const close=(a,b)=>assert.ok(Math.abs(a-b)<=1e-10*Math.max(1,Math.abs(b)),a+' != '+b);
const step=(run,sequence=1,dt=0.5,links=closed())=>run.advance({sequence,dt,links});
const balance=r=>{
  close(r.debit,r.acceptance+r.loss);
  close(r.loss,r.deliveries.reduce((q,x)=>q+x.loss,0));
  close(r.quantity,r.deliveries.reduce((q,x)=>q+x.quantity,0));
};
test('one supported series path exactly retains the FL-I01 comparison at 1.0 and 1.6 qF/Ts',()=>{
 for(const [conductivity,current] of [[1,1],[4,1.6]]){
  const base=freshSeries();base.elements[1].conductivity=conductivity;
  const expected=createPathwayFixture(base).open().evaluate({step:1,dt:0.5,links:yes});
  const r=step(fixture(s=>{s.branches[0].elements[1].conductivity=conductivity;},1).open(),1,0.5,closed(1));
  close(r.deliveries[0].current,current);close(r.quantity,expected.quantity);
  close(r.debit,expected.debited);close(r.acceptance,expected.accepted);close(r.loss,expected.loss);balance(r);
 }
});
test('two paths in parallel share drive and settle their summed transfer once',()=>{
 const r=step(fixture().open());
 assert.deepEqual(r.deliveries.map(x=>x.current),[1,1.6]);close(r.quantity,1.3);
 close(r.debit,7.8);close(r.acceptance,2.6);close(r.loss,5.2);balance(r);
});
test('branch interruption and reconnection leave the other branch valid without catch-up',()=>{
 const run=fixture().open(), isolated=step(run,1,0.5,[yes,[true,false,true]]);
 assert.equal(isolated.deliveries[1].reason,'open');close(isolated.quantity,0.5);
 const rejoined=step(run,2);close(rejoined.quantity,1.3);close(rejoined.state.receivedQuantity,1.8);
 balance(isolated);balance(rejoined);
});
test('interface mismatch isolates one branch and increasing resistance reduces its matched current',()=>{
 const mismatch=step(fixture(s=>{s.branches[1].interfaces[0].from='invalid-port';}).open());
 assert.deepEqual(mismatch.deliveries.map(x=>x.reason),['accepted','incompatible']);
 const resisted=step(fixture(s=>{s.branches[1].interfaces[0].resistance+=1;}).open());
 close(resisted.deliveries[1].current,4/3.5);close(resisted.deliveries[0].current,1);
 balance(mismatch);balance(resisted);
});
test('capacity limiting shortens the shared interval and splits delivery in current proportion',()=>{
 const run=fixture(s=>{s.receiver.quantityCapacity=0.26;}).open(), r=step(run);
 close(r.activeSeconds,0.1);close(r.deliveries[0].quantity,0.1);close(r.deliveries[1].quantity,0.16);
 close(r.state.receivedQuantity,0.26);balance(r);
 const saturated=step(run,2);
 close(saturated.quantity,0);assert.ok(saturated.deliveries.every(x=>x.reason==='full-receiver'));
});
test('source energy and receiver energy are distinct bounded credits',()=>{
 const src=step(fixture(s=>{s.source.energy=0.6;}).open());close(src.quantity,0.1);close(src.state.sourceEnergy,0);
 const recv=step(fixture(s=>{s.receiver.energyCapacity=0.2;}).open());close(recv.quantity,0.1);close(recv.state.receivedEnergy,0.2);
 balance(src);balance(recv);
});
test('empty source, equal potential and reverse direction remain zero transfer',()=>{
 for(const [edit,reason] of [[s=>{s.source.quantity=0;},'empty-source'],
 [s=>{s.source.potential=2;},'equal-potential'],[s=>{s.source.potential=1;},'reverse-not-admitted']]){
  const r=step(fixture(edit).open());
  assert.ok(r.deliveries.every(x=>x.reason===reason));close(r.debit,0);balance(r);
 }
});
test('invalid geometry, interfaces, nonfinite intervals and duplicate specimen IDs reject atomically',()=>{
 for(const edit of [s=>{s.branches[0].elements[0].area=-1;},s=>{s.branches[1].interfaces[0].resistance=Infinity;},
 s=>{s.branches[0].elements[0].id=s.branches[1].elements[0].id;},s=>{s.branches.push(s.branches[0]);}]){
  assert.throws(()=>fixture(edit),RangeError);
 }
 const run=fixture().open(), initial=run.snapshot();
 for(const input of [[1,NaN,closed()],[1,0.5,[yes,[true,,true]]],[2,0.5,closed()]]){
  assert.throws(()=>step(run,...input),RangeError);assert.deepEqual(run.snapshot(),initial);
 }
});
test('repeat evaluation, shared owner reopening and partitioned time preserve settlement',()=>{
 assert.deepEqual(tape(),tape());
 const owner=fixture(), run=owner.open();
 const one=step(run);
 assert.equal(owner.open(),run);
 assert.throws(()=>step(owner.open()),RangeError);assert.deepEqual(one.state,run.snapshot());
 const split=fixture().open();
 for(let i=1;i<=5;i++)balance(step(split,i,0.1));
 for(const key of ['sourceQuantity','sourceEnergy','receivedQuantity','receivedEnergy','loss'])
  close(one.state[key],split.snapshot()[key]);
});
