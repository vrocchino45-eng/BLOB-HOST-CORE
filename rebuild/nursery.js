import {v,bed,sat,places} from './anatomy.js'

const source=places.tender,receiver=places.fold
const axis=receiver.clone().sub(source)
export const span=axis.length()
axis.normalize()
const period=4.8
export const transit=1.46
export const assistAfter=7
const bell=(x,w)=>Math.exp(-(x*x)/(w*w))
const count=9

// The Tender sends one chemical front. The Fold answers with a pair of contractions.
// All spatial cues use distances in the same world as the swimmer.
export class Nursery {
  constructor(state,time){
    this.fedAt=Number.isFinite(state?.fedAt)&&state.fedAt>=0&&state.fedAt<=time?state.fedAt:null
    this.guided=!!state?.guided
    this.wasGuided=this.guided
    this.waves=[]
    this.flock=Array.from({length:count},(_,i)=>{
      const a=i*2.4
      const p=source.clone().add(v(Math.cos(a)*3,Math.sin(a)*1.4,Math.sin(i)*2))
      const vel=v()
      const prev=state?.flock?.[i]
      if(Array.isArray(prev)&&prev.length===7&&prev.every(Number.isFinite)){
        p.fromArray(prev);vel.fromArray(prev,3)
      }
      return {p,vel,startle:sat(prev?.[6]||0)}
    })
    this.clock(time)
  }
  save(){
    return {fedAt:this.fedAt,guided:this.guided,
      flock:this.flock.map(o=>[...o.p.toArray(),...o.vel.toArray(),o.startle])}
  }
  feed(h){
    this.fedAt=h.time;this.guided=false;this.wasGuided=false
    this.clock(h.time)
    h.emit('tender-fed',{cycle:h.cycles})
  }
  clock(t){
    this.age=this.fedAt===null?-1:t-this.fedAt
    const phase=this.age%period
    this.front=phase<0?-30:phase*span/transit
    this.sourceBeat=this.age<0?0:bell(phase,.42)
    const delay=phase-transit
    this.answer=delay<0?0:bell(delay-.12,.20)+.74*bell(delay-.61,.2)
  }
  quiet(h){
    return h.stage==='listen'&&this.age>=0&&!this.guided&&this.age<assistAfter
  }
  // A mild push, never a heading change. Bracing damps the current.
  flow(p,braced){
    if(this.age<0||this.front>10)return 0
    const d=p.distanceTo(source)
    return (braced?.085:1)*.86*bell(d-this.front,1.42)*sat((10-d)/3)*sat((p.z-12)/3)
  }
  carry(intent,p,brace){
    intent.addScaledVector(axis,this.flow(p,brace))
  }
  pulse(origin,reach,charge){
    if(origin.distanceTo(source)<reach+14){
      this.waves.push({p:origin.clone(),reach,r:0,strength:3.1+charge*2.4,hit:0})
    }
  }
  advance(h,dt,k){
    const before=this.age
    this.clock(h.time)
    if(this.quiet(h)){
      const request=k.face||k.pulse||(k.follow&&(!h.last.follow||this.age>=transit))
      if(request)this.guided=true
    }
    if(h.stage==='listen'&&before>=0&&before<assistAfter&&this.age>=assistAfter&&!this.guided){
      h.emit('guidance',{reason:'elapsed'})
    }else if(this.guided&&!this.wasGuided&&h.stage==='listen'){
      h.emit('guidance',{reason:'input'})
    }
    this.wasGuided=this.guided
    if(this.age>=0){
      for(const [i,delay] of [transit,transit+.49].entries()){
        if(Math.floor((before-delay)/period)<Math.floor((this.age-delay)/period)){
          if(h.p.distanceTo(receiver)<22)h.emit('fold-beat',{beat:i+1})
        }
      }
    }
    for(const wave of this.waves)wave.r+=dt*17
    // The same animals persist through visits. They forage, ride pressure fronts,
    // shelter around a steady Core and flinch only when a Pulse actually reaches them.
    const tracking=k.brace&&h.p.distanceTo(source)<8.8
    const toward=axis.clone(),delta=v(),goal=v()
    for(let i=0;i<this.flock.length;i++){
      const o=this.flock[i],t=h.time,a=i*2.39996+t*(.42+i*.015)
      const lane=(.5+.5*Math.sin(t*.68+i*1.32))*(this.age<0?.46:1)
      const spread=2.1+.6*Math.sin(i+t*.77)
      goal.copy(source).lerp(receiver,lane)
      goal.x+=spread*Math.cos(a)+.72*Math.sin(i+t*.68)
      goal.y+=.56+1.46*Math.sin(a*1.35+i)+.52*h.pressure
      goal.z+=1.24*Math.sin(a)
      if(tracking&&o.p.distanceTo(h.p)<6.9){
        goal.copy(h.p).add(delta.set(Math.cos(a)*1.92,.4+1.17*Math.sin(i+a),Math.sin(a)*1.92))
      }
      o.startle=Math.max(0,o.startle-dt*.98)
      for(const w of this.waves){
        if(w.hit&(1<<i))continue
        const d=delta.copy(o.p).sub(w.p).length()
        if(d>Math.min(w.reach,w.r))continue
        w.hit|=1<<i
        o.vel.addScaledVector(delta.normalize(),w.strength)
        o.startle=1
        if((w.hit&(w.hit-1))===0)h.emit('shoal-scatter',{first:i})
      }
      delta.copy(goal).sub(o.p).multiplyScalar(1.72).clampLength(0,2.7)
      o.vel.lerp(delta,1-Math.exp(-dt*(o.startle>.6?1.5:4.2)))
      o.vel.addScaledVector(toward,dt*6*this.flow(o.p,false))
      for(let j=0;j<i;j++){
        const other=this.flock[j]
        const d=delta.copy(o.p).sub(other.p).length()
        if(d<.72){
          delta.normalize().multiplyScalar((.72-d)*dt*5.4)
          o.vel.add(delta);other.vel.sub(delta)
        }
      }
      o.p.addScaledVector(o.vel,dt)
      o.p.y=Math.max(bed(o.p.x,o.p.z)+.56,o.p.y)
    }
    if(this.waves.length)this.waves=this.waves.filter(w=>w.r<w.reach)
  }
}
