import {freshSeries} from '../fl-i01/fl-i01-fixtures.mjs';
import {createTopologyFixture} from './fl-i02-topology.mjs';

const closed=()=>[true,true,true];
export function config(count=2){
  const {source,receiver,elements,interfaces}=freshSeries();
  const branches=[{id:'path-standard',elements,interfaces}];
  if(count===2){
    const second=structuredClone(branches[0]);
    second.id='path-more-conductive';
    for(const element of second.elements)element.id+='-other';
    second.elements[1].conductivity=4;
    branches.push(second);
  }
  return {id:'fl-i02',source,receiver,branches};
}
export function tape(spec=config()){
  const run=createTopologyFixture(spec).open();
  const initial=run.snapshot(), paths=run.describe();
  const steps=Array.from({length:10},(_,i)=>run.advance({
    sequence:i+1,dt:0.25,
    links:spec.branches.map((_,j)=>j===1&&i>=3&&i<6?[true,false,true]:closed())
  }));
  return {initial,paths,steps};
}
