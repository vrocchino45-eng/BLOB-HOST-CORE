import test from 'node:test';
import assert from 'node:assert/strict';
const eps=1e-10;
const close=(a,b)=>assert.ok(Math.abs(a-b)<=eps*Math.max(1,Math.abs(b)), `${a} vs ${b}`);
const positive=x=>Number.isFinite(x)&&x>0;
function reference({source, loads, arrangement}) {
 if(!Number.isFinite(source)||!Array.isArray(loads)||!loads.length
    ||!loads.every(r=>r===null||positive(r))||!['series','parallel'].includes(arrangement))throw new RangeError('Unadmitted network');
 if(arrangement==='series'){
  const current=loads.includes(null)?0:source/loads.reduce((a,b)=>a+b);
  return {currents:loads.map(()=>current),input:current,loss:current*source};
 }
 const currents=loads.map(load=>load===null?0:source/load);
 return {currents,input:currents.reduce((a,b)=>a+b),loss:currents.reduce((a,b)=>a+b)*source};
}
const angles=[0,-2*Math.PI/3,2*Math.PI/3];
const phasor=(amplitude,angle)=>[amplitude*Math.cos(angle),amplitude*Math.sin(angle)];
const sub=([ar,ai],[br,bi])=>[ar-br,ai-bi];
const add=([ar,ai],[br,bi])=>[ar+br,ai+bi];
const magnitude=pair=>Math.hypot(...pair);
test('series has uniform signed current and accountable component losses',()=>{
 const n=reference({source:12,loads:[2,4],arrangement:'series'});
 assert.deepEqual(n.currents,[2,2]);close(n.loss,4*2+4*4);
});
test('parallel accounts junction current, distinct dissipations and isolation',()=>{
 const active=reference({source:12,loads:[2,4],arrangement:'parallel'});
 const interrupted=reference({source:12,loads:[2,null],arrangement:'parallel'});
 assert.deepEqual(active.currents,[6,3]);close(active.input,9);close(active.loss,108);
 assert.deepEqual(interrupted.currents,[6,0]);close(interrupted.loss,72);
 assert.deepEqual(reference({source:12,loads:[2,null],arrangement:'series'}).currents,[0,0]);
});
test('reversing a passive reciprocal memoryless reference preserves nonnegative work',()=>{
 for(const a of ['series','parallel']){
  const f=reference({source:12,loads:[2,4],arrangement:a}),b=reference({source:-12,loads:[2,4],arrangement:a});
  close(f.input,-b.input);close(f.loss,b.loss);
 }
});
test('sinusoidal alternating and directional pulses have distinct signed throughput',()=>{
 const n=360, r=4, dt=1/n; let signed=0, throughput=0, energy=0, pulsed=0;
 for(let i=0;i<n;i++){
  const phase=2*Math.PI*i/n, potential=4*Math.sin(phase), current=potential/r;
  signed+=current*dt;throughput+=Math.abs(current)*dt;energy+=potential*current*dt;
  pulsed+=Math.max(0,current)*dt;
 }
 close(signed,0);close(energy,2);close(throughput,2*pulsed);assert.ok(throughput>.6);
});
test('balanced equal-impedance sinusoidal Wye has sqrt(3) line voltage and zero neutral sum',()=>{
 const phases=angles.map(angle=>phasor(3,angle)), branches=phases.map(([x,y])=>[x/2,y/2]);
 close(magnitude(sub(phases[0],phases[1])),3*Math.sqrt(3));
 close(magnitude(branches[0]),1.5);close(magnitude(branches.reduce(add,[0,0])),0);
});
test('balanced equal-impedance sinusoidal Delta has sqrt(3) line current',()=>{
 const voltages=angles.map(angle=>phasor(3,angle)), branches=voltages.map(([x,y])=>[x/2,y/2]);
 close(magnitude(branches[0]),1.5);
 close(magnitude(sub(branches[0],branches[2])),1.5*Math.sqrt(3));
});
test('unbalanced Wye can carry neutral current and disconnected ideal source assumptions are explicit',()=>{
 const phases=angles.map(angle=>phasor(3,angle));
 const branches=phases.map(([x,y],i)=>[x/(i===0?4:2),y/(i===0?4:2)]);
 close(magnitude(branches.reduce(add,[0,0])),0.75);
 const invalid=[[-1,2],[0,2],[NaN,2],[Infinity,2]];
 for(const loads of invalid)assert.throws(()=>reference({source:1,loads,arrangement:'series'}),RangeError);
});
