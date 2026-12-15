import * as T from 'three'
import {span,transit} from './nursery.js'
import {v,bed,places,colors,cells,routes,roots,regionOf,sat} from './anatomy.js'
import {tau,rgb,uniforms as U,mesh,environment,Fibers,fm,randomStream} from './tissue.js'

const sphere=new T.SphereGeometry(1,38,28),petal=new T.SphereGeometry(1,14,10)
const group=parent=>{const g=new T.Group();parent.add(g);return g}
const solid=(c,opacity=1)=>new T.MeshBasicMaterial({color:c,transparent:opacity<1,opacity,depthWrite:opacity===1})
const bead=(parent,size,c)=>{const m=mesh(parent,petal,solid(c));m.scale.setScalar(size);return m}
const haloMat=new T.ShaderMaterial({
  transparent:true,blending:T.AdditiveBlending,depthWrite:false,
  uniforms:{shade:{value:rgb(0xffffff)},strength:{value:1}},
  vertexShader:`varying vec2 st;
  void main(){
    st=uv;
    vec4 q=modelViewMatrix*vec4(0.,0.,0.,1.);
    q.xy+=position.xy*vec2(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz));
    gl_Position=projectionMatrix*q;
  }`,fragmentShader:`varying vec2 st; uniform vec3 shade; uniform float strength;
  void main(){vec2 u=(st-.5)*2.;float r=dot(u,u);gl_FragColor=vec4(shade,(exp(-r*5.)*.45+exp(-r*27.)) *strength *smoothstep(1.,.45,r));}`
})
const quad=new T.PlaneGeometry(1,1)
function glow(parent,c,d,opacity=1){
  const m=mesh(parent,quad,haloMat.clone())
  m.material.uniforms.shade.value=rgb(c);m.material.uniforms.strength.value=opacity
  m.scale.setScalar(d);return m
}
function jelly(c,glass=false,power=1){
  return new T.ShaderMaterial({
    uniforms:{...U,tone:{value:rgb(c)},power:{value:power}},
    defines:glass?{GLASS:1}:{},transparent:glass,depthWrite:!glass,
    vertexShader:`
    varying vec3 P,N;varying vec2 V; uniform float time;
    void main(){
      V=uv;N=normalize(mat3(modelMatrix)*normal);
      vec3 p=position*(1.+.045*sin(5.*position.y+time*2.)*sin(4.*position.x-time+position.z*3.));
      P=(modelMatrix*vec4(p,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
    }`,
    fragmentShader:fm+`
      uniform vec3 tone;uniform float power;
      void main(){
        vec3 n=normalize(N),e=normalize(cameraPosition-P);
        float rim=pow(1.-abs(dot(n,e)),2.2);
        float spec=pow(max(0.,dot(reflect(-e,n),normalize(vec3(-.45,.78,.57)))),34.);
        float light=dot(n,normalize(vec3(.28,.81,-.36)))*.5+.5;
        float rip=sin(42.*V.y+sin(V.x*37.7+time*.65)*1.92+time*1.52);
        float lattice=pow(1.-abs(noise(n.xy*4.+n.z+time*.08)-.5),23.);
        vec3 color=tone*(.13+.61*light*light+.82*rim+pow(max(0.,rip),6.)*.18+lattice*.35)*power+vec3(.96,1.,1.)*(spec*.98+.36*rim);
        float alpha=1.;
        #ifdef GLASS
        alpha=clamp(.15+rim*1.65+spec+.12*lattice,0.,1.);
        #endif
        gl_FragColor=vec4(mist(color),alpha);
      }`
  })
}
const orbit=(g,r,w,c,alpha=1)=>mesh(g,new T.TorusGeometry(r,w,6,72),solid(c,alpha))
function flower(parent,id){
  const root=group(parent),tint=colors[id],pos=places[id]
  root.position.copy(pos)
  const body=group(root), blades=[],inner=mesh(body,sphere,jelly(tint))
  const lens=glow(root,tint,4,.78)
  const crystal=bead(root,.18,0xfff5d3)
  const seed=id==='seed',arch=['fold','comb','aperture'].includes(id)
  const isHub=id==='hub',count=seed?6:arch?18:isHub?12:9
  const radius=seed?.42:arch?2.35:isHub?1.58:id==='guide'?.38:.83
  inner.scale.setScalar(arch?.2:radius*.42)
  const sheen=jelly(tint,false,.96),outer=jelly(tint,true)
  const shell=mesh(body,sphere,outer)
  shell.scale.setScalar(arch?.47:radius*.79)
  for(let i=0;i<count;i++){
    const a=i*tau/count
    const joint=group(body);joint.rotation.z=a
    const leaf=mesh(joint,petal,sheen)
    const s=radius*(i%2?.74:1)
    leaf.scale.set(.15*s,(arch?.43:.64)*s,.14*s)
    leaf.position.y=(arch?1.17:.75)*radius
    leaf.rotation.z=arch?.48:.37
    const tip=bead(joint,.044*radius+ .019,tint)
    tip.position.set(-s*.2,leaf.position.y+s*.57,.027)
    blades.push({joint,leaf,tip,a})
  }
  if(seed){
    inner.scale.set(.24,.4,.24);shell.scale.set(.37,.53,.37)
    crystal.position.z=.22;crystal.scale.set(.092,.23,.11)
  }
  const stem=new Fibers()
  if(!seed&&!arch&&id!=='guide')for(let i=0;i<6;i++){
    const a=i*tau/6
    const floor=bed(pos.x,pos.z)-pos.y-.44
    const dx=radius*Math.cos(a),dz=radius*Math.sin(a)
    stem.add([v(dx*1.7,floor,dz*1.7),v(dx*.62,floor*.6,dz*.62),v(dx*.79,floor*.23,dz*.79),v(0,0,0)],u=>(.05+radius*.18)*(1-u*.68),tint,15,6)
  }
  if(stem.faces.length)stem.make(root)
  const returned=[]
  if(isHub){
    for(let i=0;i<3;i++){
      const arc=orbit(body,1.56+i*.16,.034,colors[routes[i]],.85)
      arc.rotation.y=i*1.04;arc.rotation.x=.7
      returned.push(arc)
    }
  }
  const phase=pos.z*.36
  return (h,g)=>{
    const t=h.time
    if(!seed&&h.p.distanceToSquared(pos)>40*40){root.visible=false;return}
    const n=h.nursery, replying=id==='fold'&&n.age>=0
    const active=g.id===id&&(!replying||n.age>=transit)
    const beat=replying?n.answer:id==='tender'?n.sourceBeat:0
    const held=seed&&h.stage==='carry'
    root.visible=!seed||held||['sense','clean','draw'].includes(h.stage)
    if(!root.visible)return
    if(seed){
      root.position.copy(held?h.p:h.seed)
      if(held)root.position.add(v(.89*Math.cos(t*2),.48,.89*Math.sin(t*2)))
    }
    const fed=id==='tender'&&n.age>=0
    const done=h.memories.includes(id)||id===h.cargo||fed
    const phaseBeat=.5+.5*Math.cos(t*4*Math.PI)
    const vascular=['vascular','vein2','vein3'].includes(id)
    const energy=beat*.88+(active?1:done?.75:.37)*(vascular?.59+.59*phaseBeat:1)
    const growth=fed?sat(n.age*1.75):0
    body.scale.setScalar((held?.4:1+.46*growth)*(1+.045*Math.sin(t*2.6+phase)+beat*.13))
    body.rotation.z=(id==='grave'?-1:1)*t*(seed?.34:.105)+phase
    if(!arch&&!seed)body.rotation.x=-.67
    if(!arch)body.rotation.y=t*.34+phase*.12
    if(seed)body.rotation.z=.4*Math.sin(t*.82)
    inner.material.uniforms.power.value=energy*1.75
    sheen.uniforms.power.value=.32+energy*.83
    lens.material.uniforms.strength.value=.18+energy*(.44+.1*Math.sin(t*3))
    crystal.visible=active||done
    if(id==='silt'){
      const used=h.memories.includes('silt')||h.cargo==='silt'
      crystal.visible=!used&&h.stage!=='sieve'
    }
    const bloom=arch?((id==='fold'&&!['sense','clean','draw','carry','listen','settle'].includes(h.stage))||(id==='comb'&&h.filters===6)||id==='aperture'?1:.27+h.meter*.32):1
    for(let i=0;i<blades.length;i++){
      const {joint,leaf,tip,a}=blades[i]
      joint.rotation.x=(arch?0:seed?.36:.68)+Math.sin(2*t+3*a)*.29
      if(fed)joint.rotation.x+=growth*(.45+.13*Math.sin(t*2+a))+.24*beat
      if(replying)joint.rotation.x+=.42*beat
      if(arch){leaf.position.y=radius*(.44+bloom*.76+.32*beat);tip.position.y=leaf.position.y+radius*.45}
      tip.visible=active||done
      if(id==='comb')tip.visible=i%3===0&&i/3<h.filters
    }
    for(let j=0;j<returned.length;j++)returned[j].visible=h.cycles>0||h.memories.includes(routes[j])
  }
}
function swimmer(scene){
  const body=group(scene)
  const pearl=mesh(body,sphere,jelly(0x33edff,true))
  pearl.scale.set(.75,.73,.8)
  const interior=mesh(body,sphere,jelly(0x156b9a,false,1.4))
  interior.scale.setScalar(.46)
  const halo=glow(body,0x1ad9ff,3,.7)
  const engine=group(body)
  const heart=bead(engine,.155,0xf5ffff);heart.position.z=.52
  glow(heart,0x5efaff,6,1)
  const organs=roots.map((id,i)=>{
    const r=group(engine);r.rotation.z=i*tau/3
    const k=group(r)
    mesh(k,petal,jelly(colors[id],false,1.45)).scale.set(.14,.18,.136)
    const hot=glow(k,colors[id],.88,.62)
    return {k,hot}
  })
  for(let j=0;j<3;j++){
    const hoop=orbit(engine,.58+j*.034,.012,0x84ffff,.63)
    hoop.rotation.y=.56;hoop.rotation.x=j*1.09
  }
  const brace=orbit(body,.96,.024,0x9affdd,.9),band=orbit(body,1.03,.009,0xd6fff3,.7)
  const ripples=[]
  for(let i=0;i<3;i++){
    const m=mesh(scene,sphere,new T.ShaderMaterial({
      uniforms:{fade:{value:0}},transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
      vertexShader:`varying vec3 n;varying vec3 e;void main(){vec4 a=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;e=-a.xyz;gl_Position=projectionMatrix*a;}`,
      fragmentShader:`varying vec3 n;varying vec3 e;uniform float fade;
        void main(){
          float rim=pow(1.-abs(dot(normalize(n),normalize(e))),4.);
          gl_FragColor=vec4(.36,.96,1.,fade*(rim+.14*pow(max(0.,cos(n.y*100.)),5.)));
        }`
    }))
    m.visible=false;ripples.push(m)
  }
  const streams=new SporesLocal(body)
  // Verlet-like trailing chains have independent tips and a fixed root.
  const tails=Array.from({length:3},(_,i)=>{
    const spine=Array.from({length:14},()=>v())
    const a=i*tau/3+Math.PI/2
    const seg=new T.BufferGeometry()
    const data=new T.BufferAttribute(new Float32Array(spine.length*6*3),3)
    seg.setAttribute('position',data)
    const index=[]
    for(let j=0;j<spine.length-1;j++)for(let s=0;s<6;s++){
      const k=j*6+s,n=j*6+(s+1)%6
      index.push(k,n,k+6,n,n+6,k+6)
    }
    seg.setIndex(index)
    const m=mesh(scene,seg,solid(i===0?0x4be0ec:0x49aecf,.74))
    m.material.side=T.DoubleSide;m.frustumCulled=false
    return {spine,data,a}
  })
  let start=true
  return (h,cam,dt,events)=>{
    const t=h.time
    body.position.copy(h.p);body.position.y+=Math.sin(t*2.83)*.047
    body.quaternion.copy(cam.quaternion)
    engine.rotation.z=t*1.42
    const extended=h.vel.length()*.018
    pearl.scale.set(.75-extended*.56,.72+Math.sin(t*3)*.028,.81+extended)
    halo.material.uniforms.strength.value=.56+h.charge*.49
    heart.scale.setScalar(.15+.015*Math.cos(t*5)+h.charge*.055)
    organs.forEach(({k,hot},i)=>{
      k.position.set(0,.265+h.layout[i]*.151,.49-h.layout[i]*.085)
      hot.material.uniforms.strength.value=.72+.36*Math.sin(t*5-i*tau/3)
    })
    brace.visible=band.visible=h.last.brace
    brace.scale.y=.83+.18*h.meter+.05*Math.cos(t*9)
    band.rotation.x=t*1.48
    streams.update(t,h.last.draw)
    for(const item of events)if(item.type==='pulse'){
      const ring=ripples.shift();ripples.push(ring);ring.userData=item;ring.position.fromArray(item.origin)
      ring.visible=true;U.source.value.copy(ring.position)
    }
    for(const ring of ripples)if(ring.visible){
      const d=Math.max(.01,(t-ring.userData.t)*17)
      ring.scale.setScalar(d);ring.material.uniforms.fade.value=.72*sat(1-d/ring.userData.reach)
      if(d>ring.userData.reach)ring.visible=false
      if(ring===ripples.at(-1))U.range.value=ring.visible?d:-20
    }
    for(const {spine,data,a} of tails){
      const n=v(Math.cos(a),Math.sin(a),0).applyQuaternion(cam.quaternion)
      const root=body.position.clone().addScaledVector(n,.48)
      spine[0].copy(root)
      for(let j=1;j<spine.length;j++){
        const f=j/13,prev=spine[j-1]
        const dir=h.planted?v(Math.cos(a)*.86,-1.4,Math.sin(a)*.86):v(.31*Math.sin(t*2-j*.47+a),-.78+.24*Math.sin(j*.52-t*2+a),.36).applyQuaternion(cam.quaternion)
        dir.addScaledVector(n,.6-f*.29).addScaledVector(h.vel,-.19).normalize()
        const length=h.planted?.115:.108+extended*.56
        spine[j].lerp(prev.clone().addScaledVector(dir,length),start?1:1-Math.exp(-dt*24))
        spine[j].sub(prev).normalize().multiplyScalar(length).add(prev)
        const p=spine[j];p.y=Math.max(bed(p.x,p.z)+.035,p.y)
      }
      for(let j=0;j<14;j++){
        const p=spine[j],dir=spine[Math.min(j+1,13)].clone().sub(spine[Math.max(0,j-1)]).normalize()
        const right=dir.clone().cross(v(0,0,1)).normalize(),up=dir.clone().cross(right)
        const size=.055*(1-j/14)+.006
        for(let i=0;i<6;i++){
          const k=i*tau/6,l=size*Math.cos(k),b=size*Math.sin(k)
          data.setXYZ(j*6+i,p.x+l*right.x+b*up.x,p.y+l*right.y+b*up.y,p.z+l*right.z+b*up.z)
        }
      }
      data.needsUpdate=true
    }
    start=false
  }
}
class SporesLocal{
  constructor(body){
    this.group=group(body)
    for(let i=0;i<36;i++)bead(this.group,.027,0x94ffff)
  }
  update(t,on){
    this.group.visible=on
    if(on)this.group.children.forEach((m,i)=>{
      const u=1-(t*.98+i*.165)%1,a=i*2.04+u*3
      m.position.set(Math.cos(a)*u*2.4,Math.sin(a)*u*2.4,-u*3.8)
    })
  }
}


// Small free-swimming filter feeders, with paired fins and a translucent bell.
function shoal(scene,n){
  const school=group(scene),shell=jelly(0xffae99,true,1.42),fin=jelly(0xf397ad,true,1.36)
  const swimmers=n.flock.map((_,i)=>{
    const body=group(school)
    mesh(body,petal,shell).scale.set(.152,.132,.261)
    const heart=bead(body,.072,0xffdeb4)
    heart.position.z=.085
    const light=glow(heart,0xff9368,11,.62)
    const wings=[-1,1].map(side=>{
      const pivot=group(body)
      const foil=mesh(pivot,petal,fin)
      foil.scale.set(.185,.026,.127)
      foil.position.set(.164*side,0,-.025)
      foil.rotation.y=.48*side
      return pivot
    })
    body.scale.setScalar(.82+.11*(i%4))
    return {body,wings,light}
  })
  const forward=v(0,0,1),aim=new T.Quaternion()
  return (h,dt)=>{
    school.visible=h.p.distanceToSquared(places.tender)<32*32
    if(!school.visible)return
    swimmers.forEach(({body,wings,light},i)=>{
      const {p,vel,startle}=h.nursery.flock[i]
      body.position.copy(p)
      if(vel.lengthSq()>.005){
        aim.setFromUnitVectors(forward,vel.clone().normalize())
        body.quaternion.slerp(aim,1-Math.exp(-dt*11))
      }
      const flap=.18+.72*Math.sin(h.time*(6.6+i*.18)+i+startle*6)
      wings[0].rotation.z=flap
      wings[1].rotation.z=-flap
      light.material.uniforms.strength.value=.56+startle+h.nursery.answer*.5
    })
  }
}

// A stream of fine motes follows the response from the meal to the Fold.
// Its source stays on the Tender even if the player swims away.
function feedingStream(scene){
  const stream=group(scene)
  const motes=Array.from({length:21},(_,i)=>glow(stream,i%3?0xffbf79:0x85ffeb,.6,1))
  const wake=glow(stream,0xffb278,3.7,.6)
  const reply=glow(stream,0x9bffe8,5.4,.8)
  reply.position.copy(places.fold)
  return h=>{
    const n=h.nursery
    stream.visible=n.age>=0&&h.p.distanceToSquared(places.tender)<38*38
    if(!stream.visible)return
    const u=n.front/span
    wake.position.copy(places.tender).lerp(places.fold,sat(u))
    wake.material.uniforms.strength.value=.85*sat((1.05-u)*4)
    reply.material.uniforms.strength.value=.69*n.answer
    motes.forEach((m,i)=>{
      const j=i%3,a=2.094*j+i*.24+h.time*2.6
      const f=u-Math.floor(i/3)*.057
      m.visible=f>=0&&f<=1
      if(!m.visible)return
      const spread=.19+.64*Math.sin(Math.PI*f)
      m.position.copy(places.tender).lerp(places.fold,f)
      m.position.x+=spread*Math.cos(a);m.position.y+=spread*Math.sin(a)
      m.scale.setScalar(.38+.38*Math.sin(Math.PI*f))
    })
  }
}
export class View{
  constructor(canvas,h){
    const gl=this.gl=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'})
    const scene=this.scene=new T.Scene(),cam=this.cam=new T.PerspectiveCamera(58,1,.07,162)
    this.cameraDistance=6.6;this.quality=1;this.slow=0
    this.sky=environment(scene)
    this.organs=Object.keys(places).filter(k=>!['dense'].includes(k)).map(id=>flower(scene,id))
    const iron=mesh(scene,new T.IcosahedronGeometry(.89,1),jelly(0x984251))
    iron.position.copy(places.dense)
    this.iron=iron
    this.grain=group(scene)
    mesh(this.grain,new T.IcosahedronGeometry(.36,1),jelly(0xffb236,false,2))
    glow(this.grain,0xffbc4b,2.3,1.4)
    this.aim=new T.ArrowHelper(v(0,0,-1),v(),2,0xffd78a,.34,.21)
    scene.add(this.aim)
    this.body=swimmer(scene)
    this.school=shoal(scene,h.nursery)
    this.stream=feedingStream(scene)
    this.beacon=group(scene)
    const wing=jelly(0x64ffe6,false,1.8)
    for(let s of [-1,1]){
      const w=mesh(this.beacon,petal,wing)
      w.scale.set(.073,.215,.108);w.rotation.z=s*-.64;w.position.x=s*.136
    }
    glow(this.beacon,0x64fff1,1.48,.75)
    this.threads=routes.map((name,i)=>{
      const rope=new Fibers()
      const target=places[name],hub=places.hub,d=target.clone().sub(hub)
      for(let f=0;f<3;f++){
        const path=[]
        for(let j=0;j<=20;j++){
          const u=j/20,p=hub.clone().addScaledVector(d,u)
          p.y+=Math.sin(u*Math.PI)*(2.3+.27*f)+.25*Math.sin(u*20+f);p.x+=Math.sin(u*22+f)*.42
          path.push(p)
        }
        rope.add(path,.021,colors[name],55,4)
      }
      return rope.make(scene,true)
    })
    this.returnLights=routes.map((id,i)=>{
      const s=glow(scene,colors[id],1.45,.64)
      return {s,id}
    })
    this.flares=Array.from({length:12},(_,i)=>glow(scene,0xffd497,1.35,.67))
    this.resize()
    window.addEventListener('resize',()=>this.resize())
  }
  resize(){
    const dpi=Math.min(devicePixelRatio,1.6,Math.sqrt(1980000/(innerWidth*innerHeight)))*this.quality
    this.gl.setPixelRatio(dpi);this.gl.setSize(innerWidth,innerHeight,false)
    this.cam.aspect=innerWidth/innerHeight;this.cam.fov=innerWidth<620?69:58;this.cam.updateProjectionMatrix()
    U.pix.value=innerHeight*dpi
  }
  draw(h,dt,events){
    const g=h.goal(),t=h.time,cam=this.cam
    U.front.value=h.nursery.front
    U.time.value=t;U.pressure.value=h.pressure
    const tint=cells[h.area][1]
    U.haze.value.lerp(rgb(0x0b344c).lerp(rgb(tint),.11),dt*1.6)
    U.accent.value.lerp(rgb(0x30849a).lerp(rgb(tint),.37),dt*1.7)
    this.cameraDistance+=((h.near?3.63:h.area==='hub'?8.1:6.9)-this.cameraDistance)*(1-Math.exp(-dt*6))
    cam.rotation.set(h.pitch-.092,-h.yaw,0,'YXZ')
    const offset=v(0,.225,1).applyQuaternion(cam.quaternion)
    let distance=this.cameraDistance
    for(let s=.9;s<distance;s+=.28){
      const p=h.p.clone().addScaledVector(offset,s)
      if(p.y<bed(p.x,p.z)+.42){distance=Math.max(1.26,s-.32);break}
    }
    cam.position.copy(h.p).addScaledVector(offset,distance)
    cam.updateMatrixWorld();this.sky.position.copy(cam.position)
    this.body(h,cam,dt,events)
    this.school(h,dt)
    this.stream(h)
    for(const animate of this.organs)animate(h,g)
    this.iron.rotation.y=t*.2
    this.iron.material.uniforms.power.value=h.grain.held?1.9:1
    this.grain.visible=h.stage==='sieve'
    this.grain.position.copy(h.grain.p);this.grain.rotation.y=t*2
    this.aim.visible=h.grain.held
    if(h.grain.held){
      this.aim.position.copy(h.grain.p)
      this.aim.setDirection(h.grain.aim||h.forward())
      this.aim.setLength(1.65+h.charge*2,.34,.21)
    }
    this.threads.forEach((m,i)=>m.visible=h.cycles>0||h.memories.includes(routes[i])||h.stage==='choose')
    for(const {s,id} of this.returnLights){
      s.visible=h.memories.includes(id)||h.cycles>0||h.cargo===id
      if(!s.visible)continue
      const u=(t*(id==='vascular'?.5:id==='grave'?.13:.24))%1
      s.position.copy(places.hub).lerp(places[id],1-u)
      s.position.y+=Math.sin(u*Math.PI)*2.57
      if(h.cargo===id)s.position.copy(h.p).add(v(Math.sin(2*t)*1.04,.62,Math.cos(t*2)*1.04))
    }
    const fraction=Math.min(1,3.4/Math.max(g.dist,.1))
    this.beacon.visible=g.dist>4.9&&!h.grain.held&&!g.quiet
    this.beacon.position.copy(h.p).lerp(g.pos,fraction).add(v(.54,.62+.23*Math.sin(t*2),.1))
    this.beacon.quaternion.copy(cam.quaternion)
    this.beacon.children[0].rotation.z=.66+.4*Math.sin(t*6)
    this.beacon.children[1].rotation.z=-this.beacon.children[0].rotation.z
    this.flares.forEach((m,i)=>{
      const u=(i/12+t*.25)%1
      m.visible=g.dist>5&&!h.grain.held&&!g.quiet
      if(m.visible){
        m.position.copy(h.p).lerp(g.pos,u).add(v(Math.sin(u*8+t)*.31,Math.sin(u*6)*.5,-.08))
        m.material.uniforms.strength.value=.56*Math.sin(u*Math.PI)
        m.scale.setScalar(.24+u*.29)
      }
    })
    this.gl.render(this.scene,cam)
    // A clamped bearing survives a turn past the camera plane.
    const local=g.pos.clone().applyMatrix4(cam.matrixWorldInverse)
    const ndc=g.pos.clone().project(cam)
    const out=local.z>=0||Math.abs(ndc.x)>.85||Math.abs(ndc.y)>.59
    if(local.z>=0){ndc.x=Math.sign(local.x||1)*1.25;ndc.y=local.y*.03}
    const bound=Math.max(1,Math.abs(ndc.x)/.86,Math.abs(ndc.y)/.59)
    return {x:50+ndc.x/bound*50,y:50-ndc.y/bound*50,out,angle:Math.atan2(-ndc.y,ndc.x)}
  }
}
