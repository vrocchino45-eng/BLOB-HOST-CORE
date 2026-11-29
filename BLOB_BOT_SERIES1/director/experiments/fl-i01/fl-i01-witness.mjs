import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createPathwayFixture} from './fl-i01-pathway.mjs';
import {freshSeries, connected} from './fl-i01-fixtures.mjs';
const out=process.argv[2];
const variants=[['connected',s=>{}],['more conductive B',s=>{s.elements[1].conductivity=4;}],
 ['incompatible',s=>{s.interfaces[1].from='other-port';}],['capacity limited',s=>{s.receiver.quantityCapacity=0.625;}]];
const cases=variants.map(([name,configure])=>{
 const spec=freshSeries();configure(spec);
 const run=createPathwayFixture(spec).open(), initial=run.snapshot();
 const timeline=Array.from({length:12},(_,i)=>{
  const links=name==='incompatible'||i<4||i>6?connected:[true,false,true];
  const r=run.evaluate({step:i+1,dt:0.25,links});
  assert.ok(Math.abs(r.debited-r.accepted-r.loss)<1e-10);
  return r;
 });
 return {name,config:spec,path:run.describe(),initial,timeline};
});
fs.writeFileSync(out,JSON.stringify({verdict:'PASS',classification:'Standalone numerical runtime, fixed potentials and synthetic coefficients',cases},null,2)+'\n',{flag:'wx'});
