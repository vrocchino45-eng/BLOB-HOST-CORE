import {Nursery} from './nursery.js'
import {Grain} from './matter.js'
import {v,bed,places,routes,veins,sat,profile,regionOf,labels} from './anatomy.js'

export const version='Continuous Host 02'
const steps={
  sense:['seed','Pulse the drifting seed','pulse'],
  clean:['seed','Steady the seed until the scar lifts','brace'],
  draw:['seed','Draw the clean seed into your Core','draw'],
  carry:['tender','Bring the seed to the Tender','swim'],
  listen:['fold','Send a pulse into the Listening Fold','pulse'],
  settle:['fold','Hold steady through the reply','brace'],
  current:['scar','Pulse the current inside the scar','pulse'],
  cross:['guide','Brace and swim with the current','cross'],
  enter:['hub','Follow the Guide into the Hub','swim'],
  return:['hub','Carry the reading back to the Hub','swim'],
  porous:['silt','Pulse to find the porous grain','pulse'],
  sieve:['silt','Draw the porous grain. Leave the iron.','draw'],
  trace:['grave','Pulse to reveal the memory trace','pulse'],
  imprint:['grave','Brace and draw the trace together','both'],
  open:['comb','Touch the living membrane','commit'],
  beyond:['aperture','Swim out to Aperture Fields','swim'],
  roam:['hub','Swim freely or return to the Hub for a new cycle','roam']
}
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
export const durableKeys=['stage','layout','cargo','memories','route','index','beats','filters','cycles','time','yaw','pitch','near']
function isSession(s){
  return s?.version===version && Array.isArray(s.p) && s.p.length===3 &&
    s.p.every(Number.isFinite) && Math.abs(s.p[0])<41 && s.p[1]>=-2 && s.p[1]<=11 && Math.abs(s.p[2])<73 &&
    (Object.hasOwn(steps,s.stage)||['choose','filter','rhythm'].includes(s.stage)) &&
    Array.isArray(s.layout)&&s.layout.length===3&&s.layout.every(n=>[0,1,2].includes(n))&&
    Array.isArray(s.memories)&&s.memories.every(r=>routes.includes(r))&&new Set(s.memories).size===s.memories.length&&
    !(s.stage==='choose'&&s.memories.length===3)&&[0,1,2].includes(s.index)&&
    [0,1,2,3].includes(s.beats)&&!(s.stage==='rhythm'&&s.beats===3)&&
    [0,2,4,6].includes(s.filters)&&!(s.stage==='filter'&&s.filters===6)&&
    [null,...routes].includes(s.route)&&[null,'seed',...routes].includes(s.cargo)&&
    [s.time,s.yaw,s.pitch,s.cycles].every(Number.isFinite)
}
export const SAVE='host.continuous.02'
export class Host {
  constructor(save=null){
    this.p=v(0,3.1,34); this.vel=v(); this.time=0; this.yaw=0; this.pitch=0
    this.near=false; this.reserve=1; this.stage='sense'; this.layout=[1,2,0]
    this.cargo=null; this.memories=[]; this.route=null; this.index=0
    this.beats=0;this.filters=0;this.cycles=0
    this.seed=places.seed.clone()
    this.log=[];this.events=[];this.samples=[];this.seq=0;this.visit=1
    this.meter=0;this.armed=false;this.cool=0
    this.charge=0;this.wave=null;this.notice='';this.until=0;this.planted=false
    this.last={};this.liveTime=0;this.drift=0;this.pressure=0;this.waitFollow=false
    if(isSession(save)){
      for(const k of durableKeys)this[k]=save[k]
      this.p.fromArray(save.p)
    }
    this.grain=new Grain(this.stage==='roam'?this.cycles-1:this.cycles,isSession(save)?save.grain:null)
    this.nursery=new Nursery(isSession(save)?save.nursery:null,this.time)
    this.area=regionOf(this.p)
    this.form=profile(this.layout)
    this.emit('start',{resumed:isSession(save)})
  }
  save(){
    return {version,nursery:this.nursery.save(),grain:this.grain.save(),p:this.p.toArray(),...Object.fromEntries(durableKeys.map(k=>[k,this[k]]))}
  }
  data(){
    return {game:version,session:this.save(),events:this.log,movement:this.samples}
  }
  emit(type,info={}){
    const event={seq:++this.seq,t:+this.time.toFixed(3),type,area:this.area,visit:this.visit,stage:this.stage,...info}
    this.events.push(event);this.log.push(event)
    if(this.log.length>5000)this.log.splice(0,500)
    if(this.events.length>96)this.events.shift()
  }
  feedback(s,kind='response'){
    this.notice=s; this.until=this.time+1.8
    this.emit(kind,{text:s})
  }
  setStage(stage,note){
    this.stage=stage;this.meter=0;this.armed=false;this.wave=null
    this.emit('progress',{cargo:this.cargo})
    if(note)this.feedback(note)
  }
  setPiece(i,zone){
    if(i<0||i>2||![0,1,2].includes(zone))return
    this.layout[i]=zone;this.form=profile(this.layout)
    this.emit('composition',{layout:[...this.layout]})
  }
  place(id){
    return id==='seed'?this.seed:id==='silt'?this.grain.p:places[id]
  }
  goal(){
    let row=steps[this.stage]
    if(this.stage==='choose'){
      const name=routes[this.index]
      row=[name,'Swim toward '+labels[name]+' or choose another current','select']
    } else if(this.stage==='rhythm'){
      row=[veins[this.beats],'Pulse the living knot  ·  '+(this.beats+1)+' / 3','pulse']
    } else if(this.stage==='filter'){
      const a=['pulse','draw','brace'][Math.floor(this.filters/2)]
      row=['comb',({pulse:'Wake',draw:'Draw through',brace:'Steady'})[a]+' the paired filters  ·  '+this.filters+' / 6',a]
    }
    if(this.grain.held)row=['dense','Aim the grain at the iron or set it down','grip']
    let [id,text,action]=row
    if(this.stage==='roam'&&this.p.distanceTo(places.hub)<4.8){
      text='Release another seed into the Nursery';action='commit'
    }
    if(this.armed){text='Release Stabilize to let the tissue settle';action='release'}
    const pos=this.place(id),dist=this.p.distanceTo(pos)
    const radius=action==='pulse'?this.form.reach:action==='swim'?3.2:action==='select'?5:action==='cross'?4:4.8
    return {id,pos,text,action,dist,radius,quiet:this.nursery.quiet(this)}
  }
  select(){
    if(this.stage!=='choose')return
    for(let i=0;i<3;i++){
      this.index=(this.index+1)%3
      if(!this.memories.includes(routes[this.index]))break
    }
    this.waitFollow=false
    this.emit('select',{route:routes[this.index]})
  }
  arrive(route){
    this.route=route
    this.setStage(({silt:'porous',grave:'trace',vascular:'rhythm'})[route])
    this.emit('approach',{route})
  }
  read(){
    this.cargo=this.route
    this.setStage('return',labels[this.route]+' reading held')
  }
  deliver(){
    if(this.cargo&&!this.memories.includes(this.cargo)){
      this.memories.push(this.cargo)
      this.feedback(labels[this.cargo]+' now lives in the Hub','memory')
    }
    this.route=null;this.cargo=null;this.waitFollow=false
    if(this.memories.length===3)this.setStage('filter')
    else{
      this.index=routes.findIndex(x=>!this.memories.includes(x))
      this.waitFollow=true
      this.setStage('choose')
    }
  }
  echo(w){
    const g=this.goal()
    if(w.id!==g.id||w.stage!==this.stage||g.action!=='pulse'){
      this.feedback('Echo only  ·  no new reading','repeat');return
    }
    this.emit('echo',{id:g.id,delay:this.time-w.t})
    switch(this.stage){
      case 'sense':this.setStage('clean','Scar tissue detected');break
      case 'listen':this.setStage('settle','The Fold is listening');break
      case 'current':this.setStage('cross','The Guide is answering');break
      case 'porous':this.setStage('sieve','Porous grain located');break
      case 'trace':this.setStage('imprint','A memory is still intact');break
      case 'rhythm':
        this.beats++;this.feedback('Current synchronized  ·  '+this.beats+' / 3')
        if(this.beats===3)this.read()
        break
      case 'filter':this.filter();break
    }
  }
  filter(){
    this.filters+=2;this.meter=0
    if(this.filters===6)this.setStage('open','Six filters in harmony')
    else this.feedback('Pair aligned  ·  '+this.filters+' / 6')
  }
  releasePulse(){
    if(this.grain.releasePulse(this))return
    const g=this.goal(), charge=sat(this.charge/1.15), reach=this.form.reach+charge*5
    this.charge=0
    if(this.cool>0||this.wave){this.emit('cooldown');return}
    this.cool=.39
    const origin=this.p.clone()
    this.reserve=Math.max(0,this.reserve-charge*.13)
    if(!this.planted)this.vel.addScaledVector(this.forward(),-.35-charge*.84)
    this.emit('pulse',{origin:origin.toArray(),reach,charge})
    this.nursery.pulse(origin,reach,charge)
    if(g.dist>reach){this.feedback('Beyond the echo  ·  swim closer','miss');return}
    this.wave={t:this.time,id:g.id,stage:this.stage,origin,reach}
  }
  forward(){return v(Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),-Math.cos(this.yaw)*Math.cos(this.pitch))}
  cancel(){
    // Losing focus is never a deliberate release of a latched fold.
    this.last={}; this.charge=0;this.armed=false;this.meter=0
  }
  integrate(dt,k,g){
    const {p,vel,form}=this
    this.yaw+=((k.lookX||0)*2.1*dt+(k.mouseX||0))
    this.pitch=clamp(this.pitch+(k.lookY||0)*1.52*dt+(k.mouseY||0),-1.23,1.23)
    const delta=g.pos.clone().sub(p)
    if((k.follow||k.face)&&delta.length()>1.2){
      const desired=Math.atan2(delta.x,-delta.z)-this.yaw
      const easing=k.face?1:1-Math.exp(-dt*5)
      this.yaw+=Math.atan2(Math.sin(desired),Math.cos(desired))*easing
      this.pitch+=(clamp(Math.atan2(delta.y,Math.hypot(delta.x,delta.z)),-.72,.72)-this.pitch)*easing
    }
    const intent=this.forward().multiplyScalar(k.z||0)
    intent.addScaledVector(v(Math.cos(this.yaw),0,Math.sin(this.yaw)),k.x||0)
    intent.y+=k.up||0
    const pilot=k.follow && intent.lengthSq()<.01
    if(pilot){
      const stop=this.stage==='sieve'?.42:2.1
      intent.copy(delta).normalize().multiplyScalar(sat((g.dist-stop)*.85))
    }
    const boost=k.boost&&this.reserve>.08&&intent.lengthSq()>.05
    this.reserve=clamp(this.reserve+dt*(boost?-form.drain:(k.brace||k.draw)?.036:form.recovery),0,1)
    const speed=form.speed*(boost?1.85:1)*(k.brace?.66:1)
    intent.clampLength(0,1).multiplyScalar(speed)
    // One pressure source moves the seed, the membrane shader and the scar current.
    const scar=sat(1-Math.abs(p.z-6)/8)*sat(1-Math.abs(p.x)/12)
    const flow=scar*(.38+this.pressure*1.08)
    this.drift=flow*(k.brace?.10:1)
    intent.x+=this.drift*Math.sin(this.time*1.36)
    intent.z-=this.drift*.55
    this.nursery.carry(intent,p,k.brace)
    const floor=bed(p.x,p.z)+.76
    if(this.planted&&(k.up>0||intent.y>.26||!k.brace)){
      this.planted=false;this.detach=this.time+.42;this.emit('detach')
    }
    if(!this.planted&&k.brace&&p.y<floor+.22&&intent.y<=0&&this.time>(this.detach||0)){
      this.planted=true;this.emit('anchor')
    }
    if(this.planted){intent.multiplyScalar(form.traction);intent.y=0}
    vel.lerp(intent,1-Math.exp(-dt*(k.brace?9:5.8)))
    p.addScaledVector(vel,dt)
    const base=bed(p.x,p.z)+.76
    if(p.y<base||this.planted||base>10.5){
      if(base>10.5){p.addScaledVector(vel,-dt);vel.set(0,0,0);this.planted=false}
      else {p.y=base;vel.y=Math.max(0,vel.y)}
    }
    if(p.y>10.5){p.y=10.5;vel.y=Math.min(vel.y,0)}
    const here=regionOf(p)
    if(here!==this.area){this.area=here;this.visit++;this.emit('swim',{p:p.toArray()})}
  }
  step(dt,k={}){
    this.time+=dt;this.cool-=dt
    const t=this.time,p=this.p
    this.pressure=.5+.5*Math.sin(t*1.02)
    if(['sense','clean','draw'].includes(this.stage)){
      const a=t*.58
      this.seed.copy(places.seed).add(v(Math.sin(a+this.cycles)*1.72,Math.sin(a*2)*.49,Math.cos(a)*1.19+this.pressure*.42))
      if(this.stage==='draw')this.seed.lerp(p,this.meter*.94)
    }
    if(!k.follow)this.waitFollow=false
    if(this.waitFollow)k={...k,follow:false}
    if(k.select&&!this.last.select)this.select()
    if(this.stage==='sieve'){
      this.grain.interpret(this,k)
      k=this.grain.steer(this,k,dt)
    }
    this.nursery.advance(this,dt,k)
    const was=this.goal()
    this.integrate(dt,k,was)
    if(this.stage==='sieve')this.grain.move(this,dt,k)
    if(k.cancel){this.cancel();this.blockPulse=true}
    if(!k.pulse)this.blockPulse=false
    if(this.blockPulse)k={...k,pulse:false}
    if(k.pulse)this.charge=Math.min(1.15,this.charge+dt)
    if(!k.pulse&&this.last.pulse&&!this.blockPulse)this.releasePulse()
    if(this.wave){
      const w=this.wave,d=(t-w.t)*17
      if(d>=w.origin.distanceTo(this.place(w.id))&&d<=w.reach+.35){this.wave=null;this.echo(w)}
      else if(d>w.reach+.35){this.wave=null;this.feedback('The seed slipped past  ·  pulse again','miss')}
    }
    const g=this.goal(),near=g.dist<=g.radius
    const hold=(ok,duration)=>this.meter=sat(this.meter+dt*(ok?1/duration:-1.1))
    if(k.draw&&!this.last.draw&&!['draw','imprint','sieve','filter'].includes(this.stage))this.feedback('No compatible matter in reach','refusal')
    switch(this.stage){
      case 'clean':
        if(hold(k.brace&&near,this.form.hold)>=1)this.setStage('draw','Seed purified')
        break
      case 'draw':
        if(hold(k.draw&&near,.96)>=1){this.cargo='seed';this.setStage('carry','Seed held  ·  find the Tender')}
        break
      case 'carry':
        if(near&&this.cargo==='seed'){
          this.cargo=null;this.until=0
          this.nursery.feed(this)
          this.setStage('listen')
        }
        break
      case 'settle':
      case 'cross':{
        const crossing=this.stage==='cross'
        const onPath=!crossing?near:(p.z>=-2.8&&p.z<=14&&Math.abs(p.x)<5&&Math.abs(p.y-3.8)<4)
        if(k.brace){
          if(hold(onPath,this.form.hold)>=1&&(!crossing||near)&&!this.armed){
            this.armed=true;this.emit('armed',{id:g.id});this.until=0
          }
          if(this.armed&&g.dist>g.radius+1.6){this.armed=false;this.meter=0;this.feedback('The thread slipped  ·  brace again','drift')}
        }else if(this.last.brace){
          if(this.armed){
            this.setStage(crossing?'enter':'current',crossing?'The current carries your signal':'The tissue opens')
          }else if(this.meter>0){
            this.meter=0;this.feedback(crossing?'Brace all the way to the Guide':'Released early  ·  hold through the reply','retry')
          }
        }
        break
      }
      case 'roam':
        if(k.commit&&!this.last.commit&&near){
          this.grain=new Grain(this.cycles);this.memories=[];this.beats=0;this.filters=0;this.index=0
          this.setStage('sense','The Tender has released a new seed')
        }
        break
      case 'enter':if(near)this.deliver();break
      case 'choose':{
        // Route choice follows the swimmer. Selecting a route only points the Guide.
        const choices=routes.filter(n=>!this.memories.includes(n))
        choices.sort((a,b)=>p.distanceTo(this.place(a))-p.distanceTo(this.place(b)))
        const d=p.distanceTo(this.place(choices[0]))
        if(!k.follow&&d<12&&d+2<g.dist)this.index=routes.indexOf(choices[0])
        if(d<=5.8)this.arrive(choices[0])
        break
      }
      case 'sieve':{
        if(this.grain.held)break
        const safe=this.grain.canDraw(this)
        if(k.draw&&!this.last.draw&&!safe)this.feedback('Iron resists  ·  move nearer the gold grain','refusal')
        if(hold(k.draw&&safe,1.25)>=1){
          this.grain.incorporated=true;this.grain.flight=0
          this.grain.report(this,'incorporate');this.read()
        }
        break
      }
      case 'imprint':
        if(hold(k.draw&&k.brace&&near,1.55)>=1)this.read()
        break
      case 'return':if(near)this.deliver();break
      case 'filter':
        if(this.filters>=2&&hold(near&&(this.filters===2?k.draw:k.brace),1.2)>=1)this.filter()
        break
      case 'open':
        if(k.commit&&!this.last.commit&&near)this.setStage('beyond','The membrane unfolds')
        break
      case 'beyond':
        if(near){this.cycles++;this.waitFollow=!!k.follow;this.setStage('roam','Aperture reached  ·  the Host remembers')}
        break
    }
    if(k.brace&&!this.last.brace)this.emit('brace')
    if(k.draw&&!this.last.draw)this.emit('draw')
    this.last={follow:!!k.follow,pulse:!!k.pulse,draw:!!k.draw,brace:!!k.brace,commit:!!k.commit,select:!!k.select}
    if(t>=this.liveTime){
      this.samples.push([+t.toFixed(2),...p.toArray().map(n=>+n.toFixed(2)),this.stage,this.visit])
      if(this.samples.length>9000)this.samples.splice(0,500)
      this.liveTime=t+.2
    }
  }
}
