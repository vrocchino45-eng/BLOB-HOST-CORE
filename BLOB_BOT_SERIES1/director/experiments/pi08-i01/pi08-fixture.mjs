import {createAxialAttachment} from './pi08-attachment.mjs';

export const config = () => ({
  length: 0.12, reactionLimit: 4,
  specimens: [{id:'silt-grain-01',generation:0,mass:1,x:0,v:0},{id:'silt-grain-02',generation:0,mass:3,x:0.12,v:0}]
});

export function tape(force = 4) {
  const run = createAxialAttachment(config()).open();
  const initial = run.snapshot();
  const inputs = [
    {operation:'establish'}, {operation:'release-manipulation'},
    {operation:'load',force,dt:0.5}, {operation:'load',force:-2,dt:0.5},
    {operation:'disconnect'}, {operation:'recover',id:'silt-grain-01'}, {operation:'recover',id:'silt-grain-02'}
  ];
  const states = inputs.map((input,index)=>run.apply({...input,sequence:index+1}));
  return {initial,states};
}
