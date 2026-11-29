// Optional lab-only intent overlay. The native owner still resolves contact,
// current, receiver acceptance and physiology. Nothing here writes target or pose.
const blockedReasons=new Set(['align_core','missed_patch','out_of_reach','obstructed','target_changed','receiver_rejected','wrong_face','invalid_contact']);
const sameScope=(a,b)=>a.hostId===b.hostId&&a.cellId===b.cellId&&a.mountSequence===b.mountSequence;
const sameReceiver=(a,b)=>a?.targetId===b?.targetId&&a?.receiverId===b?.receiverId;
const scopeOf=(scope,endpoint)=>({
 hostId:scope.hostId,cellId:scope.cellId,mountSequence:scope.mountSequence,
 targetId:endpoint.targetId,receiverId:endpoint.receiverId
});
const isEndpoint=x=>x?.targetId==='silt_porosity_shelf'&&x?.receiverId==='silt_porosity_shelf_front';
const scalar=x=>Number.isFinite(x)&&x>=0&&x<=1;
const later=(next,old)=>!old||next.frame>old.frame||(next.frame===old.frame&&next.substep>old.substep);
const required=(condition,message)=>{if(!condition)throw new RangeError(message);};

export function createIntentLock({enabled=false}={}){
 let scope=null, binding=null, lastAction=0, blockedThrough=0, sawRelease=false, gated=false;
 function finish(reason,demand,claimed=false){
  return {reason,demand,claimed,binding:binding?{...binding}:null};
 }
 function advance({step,endpoint,established=false,demand,action,physicalReleased,lockEdge=false,
  unavailable=false,competition=false,cancel=false,priorReason=null}={}){
  required(step&&typeof step.hostId==='string'&&typeof step.cellId==='string'
   &&[step.frame,step.substep,step.mountSequence,action].every(n=>Number.isSafeInteger(n)&&n>=0)
   &&scalar(demand)&&typeof physicalReleased==='boolean','Invalid native sample');
  if(!enabled)return finish('native',demand);
  if(scope&&sameScope(scope,step)&&(!later(step,scope)||action<lastAction))return finish('stale',0);
  const contextChanged=scope&&!sameScope(scope,step);
  scope={...step};lastAction=action;
  function block(){
   gated=true;blockedThrough=Math.max(blockedThrough,action);sawRelease=physicalReleased;
  }
  if(contextChanged||unavailable||cancel){
   if(binding||gated||unavailable||cancel){binding=null;block();return finish('context-released',0);}
  }
  if(lockEdge&&!competition){
   if(binding){binding=null;block();return finish('unlocked',0,true);}
   if(established&&isEndpoint(endpoint)){binding=scopeOf(step,endpoint);block();return finish('locked-idle',0,true);}
  }
  if(binding&&(!isEndpoint(endpoint)||!sameReceiver(binding,endpoint))){
   block();return finish('suspended-target',0);
  }
  if(binding&&blockedReasons.has(priorReason)&&!gated){
   block();return finish('suspended-contact',0);
  }
  if(gated){
   if(physicalReleased)sawRelease=true;
   if(!sawRelease||action<=blockedThrough||demand===0)return finish(binding?'awaiting-fresh-flow':'awaiting-release',0);
   gated=false;sawRelease=false;
  }
  return finish(binding?(demand>0?'locked-request':'locked-idle'):'free',demand);
 }
 return Object.freeze({advance});
}
