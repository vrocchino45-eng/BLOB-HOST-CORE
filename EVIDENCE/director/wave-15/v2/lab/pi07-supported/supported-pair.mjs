import {createHash} from 'node:crypto';
import {slidingStep} from './pi07-sliding-reference.mjs';

const archiveSHA='2ab7ce7bdd986665ddcf339b51b263b00a4cecf9be1daf696a2dd477f226b0bd';
const check=(condition,message)=>{if(!condition)throw new RangeError(message);};
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const near=(a,b)=>Math.abs(a-b)<=1e-10*Math.max(1,Math.abs(a),Math.abs(b));
const dot=(a,b)=>a.reduce((n,x,i)=>n+x*b[i],0);

export function createLoadedPair(bytes,friction=.3){
 check(createHash('sha256').update(bytes).digest('hex')===archiveSHA,'CI10 archive stamp mismatch');
 const archive=JSON.parse(bytes), row=archive.mounted.find(x=>x.id==='pi06:mu0-e05-one-to-three');
 const impact=row?.events[0];
 check(archive.source==='286da835ab8ef6cfbcf5a58e7d2a68e8f3d39b56'&&row?.events.length===1&&row.inventoryQ===8
  &&row.beforeAndAfterReceiptHashEqual&&row.retrievals.length===2&&impact.kind==='accepted-silt-pair'
  &&!impact.inventoryTransferred&&!impact.progressionCredit&&!impact.hostReceipt,'Native mount witness absent');
 const context={hostId:impact.hostId,cellId:impact.cellId,mountSequence:impact.mountSequence,mountCount:impact.mountCount};
 const identities=impact.units.map((u,i)=>{
  const from=row.initial[i], reason=row.releases[i];
  check(u.id===from.id&&u.id===reason.unitId&&u.generation===from.scope.generation&&u.generation===reason.generation
   &&u.releaseSequence===from.release&&reason.frame===u.releaseFrame&&reason.substep===u.releaseSubstep
   &&Object.keys(context).every(k=>context[k]===from.scope[k])
   &&reason.mountSequence===context.mountSequence&&row.retrievals.some(x=>x.id===u.id),'Release lineage mismatch');
  return {id:u.id,generation:u.generation,releaseSequence:u.releaseSequence};
 });
 check(identities.length===2&&identities[0].id!==identities[1].id&&Number.isFinite(friction)&&friction>=0&&friction<=1,
  'Unsupported pair or coefficient');
 const [a,b]=impact.units, n=[...impact.normal], diff=a.outgoingVelocity.map((v,i)=>v-b.outgoingVelocity[i]);
 const tangent0=diff.map((x,i)=>x-dot(diff,n)*n[i]), norm=Math.hypot(...tangent0), t=tangent0.map(x=>x/norm);
 check(near(Math.hypot(...n),1)&&norm>1e-4&&near(dot(n,t),0),'Independent contact axes required');
 const proof={source:archive.source,archiveSHA,context,identities,impactID:impact.id,impactFrame:impact.frame,normal:n,tangent:t,
  mass:[a.mass,b.mass],Q:row.inventoryQ,hostReceipt:false,progressionCredit:false};
 let state={frame:impact.frame,phase:'ready',velocity:[dot(a.outgoingVelocity,t),dot(b.outgoingVelocity,t)],
   elapsed:0,energyLost:0,impulse:0};
 const snapshot=()=>structuredClone(state);
 function advance({frame,substep,scope,ids,normal,tangent,dt,preloads,interrupt=false,hasImpact}){
  check(state.phase!=='interrupted'&&Number.isSafeInteger(frame)&&frame===state.frame+1&&substep===0&&hasImpact===false
    &&eq(scope,context)&&eq(ids,identities),'Stale, out-of-context or impact-owned interval');
  check(Number.isFinite(dt)&&dt>=1e-6&&dt<=.1&&typeof interrupt==='boolean','Invalid interval');
  if(interrupt){
   state={...state,frame,phase:'interrupted'};
   return {reaction:0,normalWork:0,dissipation:0,state:snapshot()};
  }
  check(eq(normal,n)&&eq(tangent,t)&&Array.isArray(preloads)&&preloads.length===2
   &&[0,1].every(i=>Number.isFinite(preloads[i])&&preloads[i]>=0&&preloads[i]<=20)&&preloads[0]===preloads[1],
   'Stable axes and balanced external preload required');
  // Constraint equation from relative normal acceleration in a separate ideal guide.
  const reaction=(preloads[0]/a.mass+preloads[1]/b.mass)/(1/a.mass+1/b.mass);
  check(near(preloads[0],reaction)&&near(preloads[1],reaction),'Invalid normal support');
  const [velocityA,velocityB]=state.velocity;
  const r=slidingStep({massA:a.mass,massB:b.mass,velocityA,velocityB,load:reaction,dt,friction,support:true});
  const energy=(x,y)=>(a.mass*x*x+b.mass*y*y)/2;
  check(near(energy(velocityA,velocityB)-energy(r.nextA,r.nextB),r.loss)&&r.loss>=0
    &&near(a.mass*velocityA+b.mass*velocityB,a.mass*r.nextA+b.mass*r.nextB),'Tangent imbalance');
  state={frame,phase:'supported',velocity:[r.nextA,r.nextB],elapsed:state.elapsed+dt,energyLost:state.energyLost+r.loss,impulse:state.impulse+r.impulse};
  return {reaction,normalWork:0,dissipation:r.loss,acceptedImpulse:r.impulse,cap:r.cap,state:snapshot()};
 }
 return Object.freeze({snapshot,advance,proof:()=>structuredClone(proof)});
}
