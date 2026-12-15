import {places,v,sat,bed} from './anatomy.js'

// One porous specimen per seed cycle. No distance or aiming check may score a collision.
export class Grain {
  constructor(generation,s){
    this.id='silt-grain'
    this.generation=generation
    this.p=places.silt.clone()
    this.vel=v()
    this.held=false
    this.flight=0
    this.shots=0
    this.incorporated=false
    this.aim=null
    const valid=a=>Array.isArray(a)&&a.length===3&&a.every(Number.isFinite)
    if(s&&s.generation===generation&&valid(s.p)&&valid(s.vel)){
      this.p.fromArray(s.p);this.vel.fromArray(s.vel)
      this.shots=s.shots;this.held=!!s.held;this.flight=s.flight
      this.incorporated=!!s.incorporated
      if(valid(s.aim))this.aim=v().fromArray(s.aim)
    }
  }
  save(){
    return {...this.identity(),p:this.p.toArray(),vel:this.vel.toArray(),held:this.held,
      flight:this.flight,shots:this.shots,incorporated:this.incorporated,aim:this.aim?.toArray()}
  }
  identity(){
    return {unit:this.id,generation:this.generation,quantity:1,holder:this.incorporated?'reading':this.held?'core':'host'}
  }
  report(h,type,extra={}){
    h.emit(type,{...this.identity(),shot:this.shots,p:this.p.toArray(),...extra})
  }
  take(h){
    if(this.incorporated||this.held)return
    if(this.flight)this.report(h,'intercept')
    this.held=true;this.flight=0;this.vel.set(0,0,0);this.aim=null
    this.report(h,'grip');h.feedback('Grain held  ·  aim for the iron')
  }
  letGo(h,charge=null){
    if(!this.held)return
    this.held=false
    if(charge===null){
      this.vel.copy(h.vel).multiplyScalar(.32)
      this.report(h,'drop');h.feedback('Grain released')
    }else{
      this.shots++;this.flight=2.1
      this.vel.copy(this.aim||h.forward()).multiplyScalar(5+charge*12)
      this.report(h,'launch',{charge,velocity:this.vel.toArray()})
    }
    this.aim=null
  }
  move(h,dt,k){
    if(this.incorporated)return
    if(this.held){
      const d=this.aim||h.forward()
      this.p.copy(h.p).addScaledVector(d,k.draw?.96:1.6)
    }else{
      const pull=k.draw&&!k.brace&&this.canDraw(h)
      if(pull){
        this.p.lerp(h.p,1-Math.exp(-dt*2.5));this.vel.multiplyScalar(Math.exp(-dt*9))
      }
      const previous=this.p.clone()
      this.p.addScaledVector(this.vel,dt)
      this.vel.multiplyScalar(Math.exp(-dt*1.52))
      if(bed(this.p.x,this.p.z)>9.8){
        this.p.copy(previous);this.vel.multiplyScalar(-.32)
      }
    }
    this.p.y=Math.min(10.15,Math.max(this.p.y,bed(this.p.x,this.p.z)+.42))
    const away=this.p.clone().sub(places.dense)
    if(away.length()<1.28){
      const normal=away.lengthSq()>0?away.normalize():v(0,1,0)
      this.p.copy(places.dense).addScaledVector(normal,1.28)
      if(this.vel.dot(normal)<0){
        this.vel.reflect(normal).multiplyScalar(.42)
        if(this.flight){
          this.report(h,'contact',{receiver:'iron'})
          this.flight=0;h.feedback('Iron answered  ·  grain deflected')
        }
      }
    }
    if(this.flight>0){
      this.flight=Math.max(0,this.flight-dt)
      if(!this.flight){this.report(h,'miss-grain');h.feedback('Grain loose  ·  track the gold signal')}
    }
  }
  canDraw(h){
    const dist=h.p.distanceTo(this.p)
    return !this.incorporated&&!this.held&&dist<=4.8&&dist<h.p.distanceTo(places.dense)
  }
  interpret(h,k){
    if(k.commit&&!h.last.commit&&k.brace){
      if(this.held)this.letGo(h)
      else if(this.canDraw(h))this.take(h)
      else h.feedback('Get closer to the grain first','refusal')
      h.charge=0;h.blockPulse=true;h.meter=0
    }
    if(k.cancel&&this.held){
      this.aim=null;this.report(h,'cancel-charge');h.feedback('Grain held  ·  charge cancelled')
    }
  }
  steer(h,k,dt){
    if(!this.held)return k
    // RB reassigns the right stick to the grain while the swimmer keeps its heading.
    if(k.follow){
      const d=this.aim||h.forward()
      const yaw=Math.atan2(d.x,-d.z)+(k.lookX||0)*dt*1.7+(k.mouseX||0)
      const pitch=Math.min(1.37,Math.max(-1.37,Math.asin(d.y)+(k.lookY||0)*dt*1.45+(k.mouseY||0)))
      this.aim=v(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch))
      return {...k,lookX:0,lookY:0,mouseX:0,mouseY:0,follow:false}
    }
    if(k.face)this.aim=null
    return k
  }
  releasePulse(h){
    if(!this.held)return false
    const power=sat(h.charge/1.15)
    this.letGo(h,power)
    h.charge=0;h.reserve=Math.max(0,h.reserve-.13*power)
    return true
  }
}
