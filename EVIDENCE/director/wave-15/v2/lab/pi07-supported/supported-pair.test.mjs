import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createLoadedPair} from './supported-pair.mjs';
const bytes=readFileSync(new URL('./PI06-authenticated-source.json',import.meta.url)), f=mu=>createLoadedPair(bytes,mu);
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,a+' != '+b);
const next=(r,patch={})=>{
 const p=r.proof();
 return {frame:r.snapshot().frame+1,substep:0,scope:p.context,ids:p.identities,normal:p.normal,tangent:p.tangent,dt:.05,
  preloads:[2,2],hasImpact:false,...patch};
};
test('exact native provenance, distinct releases, Q8 and independent tangent',()=>{
 const p=f().proof(), fake=Buffer.from(bytes);fake[2]^=1;
 assert.throws(()=>createLoadedPair(fake),RangeError);
 assert.deepEqual(p.mass,[1,3]);assert.equal(p.Q,8);assert.equal(p.hostReceipt,false);
 assert.deepEqual(p.identities.map(x=>x.id),['silt-grain-01','silt-grain-02']);
 near(p.normal.reduce((n,x,i)=>n+x*p.tangent[i],0),0);
});
test('declared normal reaction and work budget across zero and positive preload',()=>{
 for(const load of [0,1,4]){
  const r=f(), x=r.advance(next(r,{preloads:[load,load]}));
  near(x.reaction,load);near(x.normalWork,0);near(x.cap,.3*load*.05);assert.ok(x.dissipation>=0);
 }
});
test('zero friction preserves velocities, and the supported stop cannot reverse slip',()=>{
 const r=f(0), before=r.snapshot();
 assert.deepEqual(r.advance(next(r)).state.velocity,before.velocity);
 const s=f(1), x=s.advance(next(s,{preloads:[20,20],dt:.1}));
 near(x.state.velocity[0],x.state.velocity[1]);near(s.advance(next(s)).dissipation,0);
});
test('partitioned intervals match one longer step in momentum and dissipation',()=>{
 const a=f(), b=f();const r=a.advance(next(a,{dt:.1}));b.advance(next(b));const s=b.advance(next(b));
 r.state.velocity.forEach((x,i)=>near(x,s.state.velocity[i]));near(r.state.energyLost,s.state.energyLost);near(r.state.impulse,s.state.impulse);
});
test('old impact, stale frame, duplicate and illegal substep cannot settle',()=>{
 const run=f(), start=run.snapshot();
 for(const form of [{frame:start.frame},{frame:start.frame+2},{hasImpact:true},{substep:1}]){
  assert.throws(()=>run.advance(next(run,form)),RangeError);assert.deepEqual(run.snapshot(),start);
 }
 const x=run.advance(next(run));assert.throws(()=>run.advance(next(run,{frame:x.state.frame})),RangeError);
});
test('mount, identity, geometry, unbalanced force and nonfinite inputs fail atomically',()=>{
 const run=f(), start=run.snapshot(), base=next(run);
 for(const form of [{normal:[0,0,1]},{tangent:[0,1,0]},{scope:{...base.scope,mountCount:99}},{ids:[]},
  {preloads:[1,2]},{preloads:[NaN,NaN]},{dt:Infinity},{dt:.2}]){
  assert.throws(()=>run.advance(next(run,form)),RangeError);assert.deepEqual(run.snapshot(),start);
 }
});
test('interruption ends consecutive ownership and leaves no catch-up',()=>{
 const r=f(), x=r.advance(next(r)), stop=r.advance(next(r,{interrupt:true}));
 near(stop.dissipation,0);assert.equal(stop.state.elapsed,x.state.elapsed);
 assert.deepEqual(stop.state.velocity,x.state.velocity);assert.throws(()=>r.advance(next(r)),RangeError);
});
