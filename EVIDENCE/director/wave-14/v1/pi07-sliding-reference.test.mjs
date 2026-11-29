import test from 'node:test';
import assert from 'node:assert/strict';
import {slidingStep} from './pi07-sliding-reference.mjs';
const common={massA:1,massB:1,velocityA:2,velocityB:0,load:2,dt:0.25,friction:0.4,support:true};
const f=overrides=>slidingStep({...common,...overrides});
const c=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,`${a} versus ${b}`);
test('zero friction and zero prescribed normal load preserve motion',()=>{
 for(const input of [{friction:0},{load:0}]){
  const r=f(input); c(r.nextA,2);c(r.nextB,0);c(r.loss,0);
 }
});
test('low and higher friction with different support and dt follow the Coulomb cap',()=>{
 for(const friction of [0.1,0.4,0.8])for(const load of [0.5,2,4])for(const dt of [0.05,0.125,0.5]){
  const r=f({friction,load,dt});
  c(r.impulse,Math.min(1,friction*load*dt));assert.ok(Math.abs(r.impulse)<=r.cap);
 }
});
test('equal and unequal inertia conserve tangent momentum and account dissipated energy',()=>{
 for(const massB of [1,3,6])for(const velocityA of [2,-2])for(const friction of [0.1,0.9]){
  const velocityB=0.2, r=f({massB,velocityA,velocityB,friction});
  c(velocityA+massB*velocityB,r.nextA+massB*r.nextB);
  const before=(velocityA**2+massB*velocityB**2)/2, after=(r.nextA**2+massB*r.nextB**2)/2;
  assert.ok(after<=before+1e-10);c(before-after,r.loss);
 }
});
test('the stopping impulse cannot reverse slip or accelerate a settled pair',()=>{
 for(const velocityA of [-0.02,0,0.02]){
  const r=f({velocityA,load:50});c(r.nextSlip,0);assert.ok(r.loss>=0);
  const settled=f({velocityA:r.nextA,velocityB:r.nextB,load:50});c(settled.impulse,0);
 }
});
test('constant support gives partition parity until the pair settles',()=>{
 for(const load of [2,50]){
  const a=f({dt:0.5,load});let b={nextA:2,nextB:0}, sum=0;
  for(let i=0;i<5;i++){b=f({dt:0.1,load,velocityA:b.nextA,velocityB:b.nextB});sum+=b.loss;}
  c(a.nextA,b.nextA);c(a.nextB,b.nextB);c(a.loss,sum);
 }
});
test('contact loss and impact exclusion settle nothing and accumulate no catch-up',()=>{
 for(const control of [{support:false},{impact:true}]){
  const before=f({}), paused=f({...control,velocityA:before.nextA,velocityB:before.nextB});
  assert.equal(paused.eligible,false);c(paused.impulse,0);c(paused.loss,0);
  const resume=f({velocityA:paused.nextA,velocityB:paused.nextB});c(resume.impulse,before.impulse);
 }
});
test('invalid or nonfinite input fails closed',()=>{
 for(const control of [{massA:0},{massB:-1},{dt:0},{dt:NaN},{dt:2},{load:-1},{load:Infinity},
  {friction:-1},{friction:1.1},{velocityA:NaN},{support:'yes'},{impact:null}]){
  assert.throws(()=>f(control),RangeError);
 }
});
