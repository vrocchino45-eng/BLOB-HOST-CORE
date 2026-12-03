import {SiltPressureRouteSystem} from './src/routes/SiltPressureRouteSystem.js';
import * as THREE from 'three';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {SiltCompressionContact} from './src/contact/SiltCompressionContact.js';
import {MaterialIdentityLedger} from './src/ecology/MaterialIdentityLedger.js';
import {HostConnectionReceiptLedger} from './src/core/HostConnectionReceiptLedger.js';
const source=readFileSync(new URL('./src/routes/SiltPressureRouteSystem.js',import.meta.url),'utf8');
const checks=[];function check(name,fn){try{fn();checks.push({name,status:'PASS'});}catch(e){checks.push({name,status:'FAIL',error:String(e.stack||e)});}}
function fixture({imprint=false}={}){
 const id='silt-grain-01',unit={id,generation:1,phase:'settled',mass:1};
 const f={frame:1,activeHostId:'host-fixture',activeCellId:'CELL_SILT_PRESSURE_ROUTE_001',
  runtimeSimulationSubstepIndex:0,input:{stabilizeHeld:false},
  firstSliceRuntimeMount:{activeRuntimeCellId:'CELL_SILT_PRESSURE_ROUTE_001',mountSequence:1,
   activeSystemIds:['siltPressureRouteSystem']},
  inspectionCamera:{active:false,coreWorkActive:false},tightInspectionCamera:{active:false,coreWorkActive:false},
  statusPage:{open:false},siltMaterialAim:{candidateId:'silt-grain-02'}};
 const r=new SiltPressureRouteSystem({recipeDataSystem:{},scene:new THREE.Scene(),
  playerRoot:new THREE.Object3D(),frameState:f,camera:null,
  hostConnectionReceiptLedger:new HostConnectionReceiptLedger()});
 r.elapsed=10;r.materialIdentity=new MaterialIdentityLedger({originRegion:'silt',originSignature:'fixture'});
 r.siltContact=new SiltCompressionContact({position:[0,0,0]});
 r.livingCycle={active:true,units:[unit]};r.siltAimLockedId=id;r.active=true;
 r.setVisible=function(v){this.fixtureVisible=v;};
 r.publish=function(frameState,visible){this.fixturePublished=visible;};
 r.materialIdentity.register({id,mass:1});r.materialIdentity.transfer(id,'grip','individual');
 assert.equal(r.siltGrip.tryGrip({unit,unitPosition:[.2,.1,0],corePosition:[0,0,0],stabilizeHeld:true,aPressed:true}),true);
 r.siltTrajectory.beginHold(id,r.siltGrip.position);
 if(imprint)for(let i=0;i<2;i++)r.siltContact.update({dt:0,heldId:id,heldPosition:r.siltGrip.position,
  corePosition:[0,0,0],braceHeld:true,bracedPulse:true});
 return {r,f,id};
}
check('Free deliberate release preserves held ID and creates one Host observation',()=>{
 const {r,f,id}=fixture();r.updateSiltGrip(f,.05);
 assert.equal(r.siltGrip.heldId,null);assert.equal(f.siltMaterialAim.heldId,null);
 assert.ok(r.siltTrajectory.free.has(id));assert.equal(r.hostConnectionReceiptLedger.acceptedTotal,1);
 assert.equal(r.hostConnectionReceiptLedger.records[0].subjectId,id);
 const event=r.transactionTrace.find(e=>e.kind==='silt-trajectory');assert.equal(event.candidateAtFrameStart,'silt-grain-02');assert.equal(event.unitId,id);
 assert.equal(r.materialIdentity.totalMass(),1);
});
check('Repeated release input cannot mint another trajectory or Host observation',()=>{
 const {r,f}=fixture();r.updateSiltGrip(f,.05);r.updateSiltGrip(f,.05);
 assert.equal(r.siltTrajectory.releases,1);assert.equal(r.hostConnectionReceiptLedger.acceptedTotal,1);
});
check('Imprinted braced contact seats the same grain and cancels free trajectory',()=>{
 const {r,f,id}=fixture({imprint:true});assert.equal(r.siltContact.imprinted,true);assert.equal(r.siltContact.braced,true);
 r.updateSiltGrip(f,.05);assert.equal(r.siltPlateSeat.unitId,id);assert.equal(r.siltGrip.heldId,null);
 assert.equal(r.siltTrajectory.held.has(id),false);assert.equal(r.siltTrajectory.free.has(id),false);
 assert.equal(r.hostConnectionReceiptLedger.acceptedTotal,0);
 assert.equal(r.transactionTrace.filter(e=>e.kind==='silt-seat').length,1);
});
check('Absorb withdrawal cannot seat an imprinted grain',()=>{
 const {r,f,id}=fixture({imprint:true});f.input.absorbHeld=true;r.updateSiltGrip(f,.05);
 assert.equal(r.siltPlateSeat.unitId,null);assert.equal(r.siltTrajectory.free.has(id),true);
});
check('Unimprinted contact follows free release rather than seating',()=>{
 const {r,f,id}=fixture();r.siltContact.update({dt:0,heldId:id,heldPosition:r.siltGrip.position,corePosition:[0,0,0],braceHeld:true});
 assert.equal(r.siltContact.imprinted,false);r.updateSiltGrip(f,.05);assert.equal(r.siltPlateSeat.unitId,null);assert.ok(r.siltTrajectory.free.has(id));
});
check('Release flushes pending absorb displacement under original held ID once',()=>{
 const {r,f,id}=fixture();r.heldAbsorbReportDistance=.0123;r.heldAbsorbReportSeconds=.02;r.heldAbsorbId=id;
 r.updateSiltGrip(f,.05);const rows=r.transactionTrace.filter(e=>e.kind==='held-material-motion'&&e.verb==='absorb');
 assert.equal(rows.length,1);assert.equal(rows[0].heldGrainId,id);assert.equal(rows[0].appliedDisplacement,.0123);
 assert.equal(r.heldAbsorbReportDistance,0);r.flushHeldAbsorbMotion(f);assert.equal(r.transactionTrace.filter(e=>e.verb==='absorb').length,1);
});
check('Unmount releases locally, restores ledger ownership and grants no Host disturbance',()=>{
 const {r,f,id}=fixture();r.heldAbsorbReportDistance=.02;f.activeCellId='CELL_SIGNAL_CHORUS_NERVE_001';r.onRuntimeUnmount(f);
 assert.equal(r.active,false);assert.equal(r.fixtureVisible,false);assert.equal(r.siltGrip.heldId,null);
 assert.equal(r.materialIdentity.get(id).owner,'environment');assert.equal(r.materialIdentity.totalMass(),1);
 assert.equal(r.siltTrajectory.free.get(id).releaseReason,'region-hidden');assert.equal(r.hostConnectionReceiptLedger.acceptedTotal,0);
 assert.equal(f.siltMaterialAim.state,'hidden');assert.equal(r.siltContact.heldId,null);
});
check('Unmount repairs stale grip ledger owners within the same ledger only',()=>{
 const {r,f}=fixture();r.materialIdentity.register({id:'silt-grain-02',mass:1});r.materialIdentity.transfer('silt-grain-02','grip','individual');
 r.onRuntimeUnmount(f);assert.ok([...r.materialIdentity.records.values()].every(e=>e.owner==='environment'));assert.equal(r.materialIdentity.totalMass(),2);
});
check('Mismatched held-generation charge is rejected without releasing the grain',()=>{
 const {r,f,id}=fixture();const unit=r.livingCycle.units[0];
 const step={hostId:f.activeHostId,cellId:f.activeCellId,mountSequence:1,frame:f.frame,substep:f.runtimeSimulationSubstepIndex};
 f.input={stabilizeHeld:true,pulseHeld:true,pulsePressed:false,
  siltLaunchCharge:{...step,unitId:id,generation:unit.generation+1,sequence:1,
   validCharge:true,charge01:.75,commitPressed:true}};
 f.targeting={active:true,targetId:'silt_porosity_shelf',attentionActive:true,
  attentionTargetId:'silt_porosity_shelf',siltLaunchAim:{...step,direction:[0,0,1]}};
 const rejection=r.readMaterialLaunch(f,unit);
 assert.equal(rejection.ready,false);assert.equal(rejection.validCharge,false);
 assert.equal(rejection.rejectionReason,'charge_unavailable');
 r.updateSiltGrip(f,.05);
 assert.equal(r.siltGrip.heldId,id);assert.equal(r.siltTrajectory.free.has(id),false);
 assert.equal(r.hostConnectionReceiptLedger.acceptedTotal,0);assert.equal(r.lastMaterialLaunch,null);
});
const report={pass:'SILT-RELEASE-INTEGRATION1',scope:'production route constructor and prototype methods with constructor-owned dependencies and real helper ledgers; controlled release/unmount fixtures; presentation callbacks stubbed',
 sourceRouteSHA256:createHash('sha256').update(source).digest('hex'),checks,
 summary:{passed:checks.filter(c=>c.status==='PASS').length,failed:checks.filter(c=>c.status==='FAIL').length},
 notVerified:['camera-based acquisition or seated extraction','full update scheduling and post-grip ledger reconciliation','actual authored recipe and geometry','live controls, camera, audio, feel','intermittent disappearance']};
console.log(JSON.stringify(report,null,2));if(report.summary.failed)process.exitCode=1;
