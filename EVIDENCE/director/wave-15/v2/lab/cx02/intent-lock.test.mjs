import test from 'node:test';
import assert from 'node:assert/strict';
import {createIntentLock} from './intent-lock.mjs';
const canonical={targetId:'silt_porosity_shelf',receiverId:'silt_porosity_shelf_front'};
const row=(frame,edits={})=>({
 step:{hostId:'host-fixture',cellId:'silt-fixture',mountSequence:1,frame,substep:0},
 endpoint:canonical,demand:.4,action:1,physicalReleased:false,established:true,...edits
});
const start=()=>{const run=createIntentLock({enabled:true});run.advance(row(1,{lockEdge:true}));return run;};
test('default remains a passthrough',()=>{
 const x=createIntentLock().advance(row(1,{lockEdge:true,competition:false}));
 assert.deepEqual(x,{reason:'native',demand:.4,claimed:false,binding:null});
});
test('a fresh explicit lock claims only an established, unclaimed offer',()=>{
 for(const edits of [{established:false},{competition:true},{endpoint:null}]){
  const run=createIntentLock({enabled:true});
  assert.equal(run.advance(row(1,{lockEdge:true,...edits})).claimed,false);
 }
 const x=createIntentLock({enabled:true}).advance(row(1,{lockEdge:true}));
 assert.equal(x.claimed,true);assert.equal(x.reason,'locked-idle');assert.equal(x.demand,0);
 assert.deepEqual([x.binding.targetId,x.binding.receiverId],[canonical.targetId,canonical.receiverId]);
});
test('no delivery continues after locking until a low sample and genuinely fresh action',()=>{
 const run=start();
 assert.equal(run.advance(row(2,{action:2})).demand,0);
 run.advance(row(3,{action:2,demand:0,physicalReleased:true}));
 assert.equal(run.advance(row(4,{action:3})).demand,.4);
});
test('look is irrelevant to receiver identity and target conflicts suspend without switching',()=>{
 const run=start();run.advance(row(2,{demand:0,physicalReleased:true}));
 const active=run.advance(row(3,{action:2,look:0.8}));
 assert.equal(active.demand,.4);
 const wrong={...canonical,receiverId:'other'};
 const stop=run.advance(row(4,{endpoint:wrong,action:2}));
 assert.equal(stop.demand,0);assert.deepEqual(stop.binding,active.binding);
 assert.equal(run.advance(row(5,{action:2})).demand,0);
});
test('native rejection suspends a request and movement alone cannot restart it',()=>{
 const run=start();run.advance(row(2,{demand:0,physicalReleased:true}));
 run.advance(row(3,{action:2}));
 assert.equal(run.advance(row(4,{action:2,priorReason:'align_core'})).reason,'suspended-contact');
 assert.equal(run.advance(row(5,{action:2,priorReason:'ready'})).demand,0);
 run.advance(row(6,{action:2,demand:0,physicalReleased:true}));
 assert.equal(run.advance(row(7,{action:3,priorReason:'extending'})).demand,.4);
});
test('duplicate steps, context cancellation, changed mount and explicit release all prevent stale demand',()=>{
 const run=start();run.advance(row(2,{demand:0,physicalReleased:true}));
 run.advance(row(3,{action:2}));
 assert.equal(run.advance(row(3,{action:2,lockEdge:true})).reason,'stale');
 assert.equal(run.advance(row(4,{action:2,lockEdge:true})).reason,'unlocked');
 assert.equal(run.advance(row(5,{action:2})).demand,0);
 const cancel=start().advance(row(2,{cancel:true}));assert.equal(cancel.binding,null);assert.equal(cancel.demand,0);
 const mount=row(2);mount.step.mountSequence=2;
 assert.deepEqual(start().advance(mount),{reason:'context-released',demand:0,claimed:false,binding:null});
});
