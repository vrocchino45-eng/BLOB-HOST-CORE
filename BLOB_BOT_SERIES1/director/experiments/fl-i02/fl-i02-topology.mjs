import {createPathwayFixture} from '../fl-i01/fl-i01-pathway.mjs';

// A laboratory boundary with one source, one receiver and at most two series paths.
const requireValid = (condition, message) => {
  if (!condition) throw new RangeError(message);
};
const identifier = value => typeof value === 'string' && /^[a-z][a-z0-9-]{1,47}$/.test(value);

export function createTopologyFixture(config) {
  const {id,source,receiver,branches} = structuredClone(config);
  requireValid(identifier(id) && Array.isArray(branches) && branches.length >= 1 && branches.length <= 2
    && branches.filter(Boolean).length === branches.length && branches.every(branch=>identifier(branch.id))
    && new Set(branches.map(branch=>branch.id)).size === branches.length,'One or two distinct series paths required');
  // Reuse the FL-I01 constitutive validation and geometry. Branch descriptions own no settlement.
  const paths=branches.map(branch=>({
    id:branch.id,
    ...createPathwayFixture({id:branch.id,source,receiver,elements:branch.elements,interfaces:branch.interfaces}).open().describe()
  }));
  const identities=paths.flatMap(path=>path.elementIds);
  requireValid(new Set(identities).size===identities.length,'Independent material identities required for parallel branches');

  let state={
    sequence:0, sourceQuantity:source.quantity, sourceEnergy:source.energy,
    receivedQuantity:0, receivedEnergy:0, loss:0
  };
  const snapshot=()=>({id,...state});
  function advance({sequence,dt,links}={}){
    requireValid(Number.isSafeInteger(sequence)&&sequence===state.sequence+1
      && Number.isFinite(dt)&&dt>=1e-6&&dt<=1
      && Array.isArray(links)&&links.length===paths.length
      && paths.every((_,i)=>Array.isArray(links[i])&&links[i].length===3
        && [0,1,2].every(j=>typeof links[i][j]==='boolean')),'Invalid interval, branch links or sequence');
    const demand=paths.map((path,i)=>{
      if(!path.compatible)return {reason:'incompatible',current:0};
      if(links[i].includes(false))return {reason:'open',current:0};
      if(path.drive===0)return {reason:'equal-potential',current:0};
      if(path.drive<0)return {reason:'reverse-not-admitted',current:0};
      return {reason:'accepted',current:path.drive/path.resistance};
    });
    const current=demand.reduce((sum,row)=>sum+row.current,0);
    const receiverLimit=Math.min(Math.max(0,receiver.quantityCapacity-state.receivedQuantity),
      receiver.potential>0?Math.max(0,receiver.energyCapacity-state.receivedEnergy)/receiver.potential:Infinity);
    const sourceLimit=source.potential>0?Math.min(state.sourceQuantity,state.sourceEnergy/source.potential):0;
    const available=Math.min(receiverLimit,sourceLimit);
    const activeSeconds=current>0?Math.min(dt,available/current):0;
    const deliveries=paths.map((path,i)=>{
      const row=demand[i], quantity=row.current*activeSeconds;
      const loss=r=>r*row.current*quantity;
      const bulkLoss=path.bulk.map(loss), interfaceLoss=path.contact.map(loss);
      const reason=row.reason==='accepted'&&quantity===0
        ? sourceLimit===0?'empty-source':'full-receiver'
        : row.reason;
      return {id:path.id,reason,current:quantity>0?row.current:0,quantity,bulkLoss,interfaceLoss,
        loss:[...bulkLoss,...interfaceLoss].reduce((sum,value)=>sum+value,0)};
    });
    const quantity=deliveries.reduce((sum,row)=>sum+row.quantity,0);
    const debit=quantity*source.potential, acceptance=quantity*receiver.potential;
    const loss=deliveries.reduce((sum,row)=>sum+row.loss,0), tolerance=1e-10*Math.max(1,debit);
    requireValid([quantity,debit,acceptance,loss,state.loss+loss].every(Number.isFinite)
      && quantity<=available+tolerance&&debit<=state.sourceEnergy+tolerance
      && Math.abs(debit-acceptance-loss)<=tolerance,'Unbalanced isolated topology step');
    state={sequence,sourceQuantity:Math.max(0,state.sourceQuantity-quantity),
      sourceEnergy:Math.max(0,state.sourceEnergy-debit),
      receivedQuantity:Math.min(receiver.quantityCapacity,state.receivedQuantity+quantity),
      receivedEnergy:Math.min(receiver.energyCapacity,state.receivedEnergy+acceptance),loss:state.loss+loss};
    return {activeSeconds,quantity,debit,acceptance,loss,deliveries,state:snapshot()};
  }
  const owner=Object.freeze({advance,snapshot,describe:()=>structuredClone(paths)});
  return Object.freeze({open:()=>owner});
}
