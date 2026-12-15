import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Host} from './host.js'
import {routes,places,profile,bed} from './anatomy.js'

const tick=(h,k={},n=1)=>{for(let i=0;i<n;i++)h.step(1/60,k)}
const pulse=h=>{tick(h,{pulse:true},4);tick(h,{},36)}
function swim(h){
  const id=h.goal().id
  for(let n=0;n<60*18;n++){
    const g=h.goal()
    if((id==='hub'&&g.id!==id)||g.dist<2.7)return
    tick(h,{follow:true},1)
  }
  throw Error('No approach at '+h.stage+' '+h.p.toArray())
}
function enter(h){
  for(const [s,action] of [['sense','pulse'],['clean','brace'],['draw','draw'],['carry','swim'],['listen','pulse'],['settle','brace'],['current','pulse'],['cross','brace'],['enter','swim']]){
    assert.equal(h.stage,s)
    if(action==='pulse'){swim(h);pulse(h)}
    else if(action==='swim'){for(let i=0;i<600&&h.stage===s;i++)tick(h,{follow:true})}
    else{
      for(let i=0;i<600&&h.stage===s&&!h.armed;i++)tick(h,{follow:true,[action]:true})
      tick(h,{})
    }
    assert.notEqual(h.stage,s)
  }
  assert.equal(h.stage,'choose')
}
function journey(order){
  let h=new Host()
  enter(h)
  for(let name of order){
    tick(h) // Let go of assisted swim at the Hub before choosing the next current.
    for(let j=0;j<3&&routes[h.index]!==name;j++){tick(h,{select:true});tick(h)}
    assert.equal(routes[h.index],name)
    swim(h)
    if(name==='vascular')for(let i=0;i<3;i++){swim(h);pulse(h)}
    else{
      pulse(h)
      tick(h,{follow:true,brace:name==='grave',draw:true},116)
    }
    assert.equal(h.stage,'return')
    assert.equal(h.cargo,name)
    h=new Host(JSON.parse(JSON.stringify(h.save())))
    swim(h)
    assert.deepEqual(h.memories,order.slice(0,order.indexOf(name)+1))
  }
  assert.equal(h.stage,'filter')
  swim(h);pulse(h);tick(h,{draw:true},90);tick(h,{brace:true},90);assert.equal(h.filters,6)
  tick(h,{commit:true});assert.equal(h.stage,'beyond')
  for(let i=0;i<900&&!h.cycles;i++)tick(h,{follow:true})
  assert.equal(h.cycles,1)
  assert.equal(h.area,'aperture')
  assert.equal(h.stage,'roam')
  assert.deepEqual(h.memories,order)
  const pos=h.p.clone()
  tick(h,{z:-1},60)
  assert.ok(pos.distanceTo(h.p)>2)
  return h
}
test('A pulse arrives with delay. A repeat cannot grant progress.',()=>{
  const h=new Host()
  tick(h,{pulse:true},4);tick(h);assert.equal(h.stage,'sense')
  tick(h,{},30);assert.equal(h.stage,'clean')
  pulse(h);assert.equal(h.stage,'clean')
  assert.ok(h.log.some(e=>e.type==='repeat'))
})
test('Moving seed remains available after a miss or a refused draw',()=>{
  let h=new Host();tick(h,{z:-1},70);pulse(h)
  assert.ok(h.log.some(e=>e.type==='miss'));tick(h,{draw:true},20)
  assert.ok(h.log.some(e=>e.type==='refusal'));swim(h);pulse(h);assert.equal(h.stage,'clean')
})
test('Early release, backtrack, full reply, drift and retry. 10 crossings without warps.',()=>{
  for(let i=0;i<10;i++){
    const h=new Host();swim(h);pulse(h);tick(h,{follow:true,brace:true},104);tick(h,{follow:true,draw:true},86)
    swim(h);pulse(h);assert.equal(h.stage,'settle')
    tick(h,{brace:true},10+i);tick(h);assert.equal(h.stage,'settle');assert.ok(h.log.some(e=>e.type==='retry'))
    tick(h,{brace:true,follow:true},110);assert.ok(h.armed);h.cancel();tick(h);assert.equal(h.stage,'settle')
    tick(h,{z:-1},85);swim(h);tick(h,{follow:true,brace:true},110);tick(h)
    assert.equal(h.stage,'current');swim(h);pulse(h)
    tick(h,{brace:true,follow:true},250);assert.ok(h.armed)
    tick(h,{brace:true,x:1},200);assert.equal(h.armed,false);tick(h);assert.equal(h.stage,'cross')
    tick(h,{brace:true,follow:true},325);tick(h);assert.equal(h.stage,'enter')
    swim(h);assert.equal(h.stage,'choose')
    assert.equal(h.log.filter(e=>e.type==='progress'&&e.stage==='choose').length,1)
    const p=h.p.clone();tick(h,{z:-1},32);assert.ok(h.p.distanceTo(p)>1)
  }
})
for(const a of routes)for(const b of routes)if(b!==a){
  const order=[a,b,routes.find(x=>x!==a&&x!==b)]
  test('Return sequence '+order.join(' → '),()=>{journey(order);journey(order)})
}
test('All core assignments persist. Composition changes feel.',()=>{
  const h=new Host(),layouts=new Set(),counts=new Set()
  for(let i=0;i<27;i++){
    for(let j=0;j<3;j++)h.setPiece(j,Math.floor(i/3**j)%3)
    const copy=new Host(JSON.parse(JSON.stringify(h.save())))
    assert.deepEqual(copy.form,h.form)
    layouts.add(copy.layout.join());counts.add([0,1,2].map(n=>copy.layout.filter(a=>a===n).length).join())
  }
  assert.equal(layouts.size,27);assert.equal(counts.size,10)
  const deep=profile([0,0,0]), skin=profile([2,2,2])
  assert.ok(deep.speed<skin.speed&&deep.recovery>skin.recovery&&deep.drain<skin.drain)
})
test('90s free swim with landing, brace and release',()=>{
  const h=new Host();tick(h,{up:-1,brace:true},120);assert.ok(h.planted)
  tick(h,{up:1,brace:true},30);assert.ok(!h.planted)
  for(let i=0;i<90*60;i++){
    tick(h,{z:1,lookX:.22,up:Math.sin(i*.02),boost:i%200<60})
    assert.ok(Number.isFinite(h.p.y)&&h.p.y>=bed(h.p.x,h.p.z)+.74)
  }
  assert.ok(h.p.distanceTo(places.seed)>1)
})
test('Silt specimen travels, survives pause, cancels, misses, returns and deflects once',()=>{
  let h=new Host();enter(h);tick(h);swim(h);pulse(h)
  assert.equal(h.stage,'sieve')
  const recover=()=>{
    for(let i=0;i<480&&(!h.grain.canDraw(h)||h.goal().dist>1.2);i++)tick(h,{follow:true})
    assert.ok(h.grain.canDraw(h))
    tick(h,{brace:true,commit:true});tick(h)
    assert.ok(h.grain.held)
  }
  recover()
  const id=h.grain.identity()
  tick(h,{z:-1},72);tick(h,{},50)
  const pos=h.grain.p.clone()
  h=new Host(JSON.parse(JSON.stringify(h.save())))
  assert.deepEqual(h.grain.identity(),id);assert.ok(h.grain.p.equals(pos))
  tick(h,{brace:true,pulse:true},30)
  tick(h,{pulse:true,cancel:true});tick(h,{pulse:true},4);tick(h)
  assert.equal(h.grain.shots,0);assert.equal(h.charge,0);assert.ok(h.grain.held)
  // Face the iron, then swing the independent aim off axis.
  tick(h,{face:true});tick(h,{follow:true,lookX:1},57)
  tick(h,{brace:true,pulse:true},45);tick(h,{},135)
  assert.equal(h.log.filter(x=>x.type==='miss-grain').length,1)
  assert.ok(!h.log.some(x=>x.type==='contact'))
  recover()
  tick(h,{brace:true,commit:true});tick(h)
  assert.ok(!h.grain.held)
  recover()
  for(let i=0;i<300&&h.goal().dist>7;i++)tick(h,{face:true,z:1})
  tick(h,{face:true},70);assert.ok(h.goal().dist<7)
  tick(h,{face:true,brace:true,pulse:true},69);tick(h,{},150)
  assert.equal(h.log.filter(x=>x.type==='contact').length,1)
  assert.equal(h.grain.shots,2)
  const lost=h.grain.p.clone()
  tick(h,{face:true,z:-1},180)
  assert.ok(h.p.distanceTo(lost)>8)
  recover();assert.deepEqual(h.grain.identity(),id)
  tick(h,{brace:true,commit:true});tick(h)
  tick(h,{follow:true,draw:true},187)
  assert.equal(h.cargo,'silt')
  assert.equal(h.log.filter(x=>x.type==='incorporate').length,1)
  assert.equal(h.grain.identity().quantity,1)
  assert.ok(!h.log.some(x=>x.type==='pulse'))
})
test('Assisted swim yields to the player at the Hub. A new cycle preserves position and history.',()=>{
  const h=new Host();enter(h);tick(h,{follow:true},120)
  assert.equal(h.stage,'choose')
  assert.ok(h.goal().dist>18)
  const a=journey(['grave','silt','vascular'])
  const layout=a.layout.slice()
  swim(a);tick(a)
  const p=a.p.clone()
  tick(a,{commit:true})
  assert.equal(a.stage,'sense');assert.equal(a.cycles,1)
  assert.equal(a.memories.length,0);assert.deepEqual(a.layout,layout)
  assert.equal(a.grain.generation,1)
  assert.ok(a.p.distanceTo(p)<.2)
  swim(a);pulse(a);assert.equal(a.stage,'clean')
})
test('An incomplete or foreign save cannot replace a fresh swim',()=>{
  const h=new Host({version:new Host().save().version,p:[1,2,3]})
  assert.equal(h.stage,'sense');assert.deepEqual(h.layout,[1,2,0])
})

function delivery(){
  const h=new Host()
  swim(h);pulse(h);tick(h,{follow:true,brace:true},104);tick(h,{follow:true,draw:true},86)
  assert.equal(h.stage,'carry')
  for(let i=0;i<600&&h.stage==='carry';i++)tick(h,{follow:true})
  assert.equal(h.stage,'listen')
  assert.equal(h.cargo,null)
  assert.ok(h.goal().quiet)
  return h
}
test('One meal, one moving front, two replies. No automatic progression or camera steering.',()=>{
  const h=delivery(),t=h.time,yaw=h.yaw,pitch=h.pitch
  assert.equal(h.nursery.front,0)
  tick(h,{},60)
  assert.ok(h.nursery.front>3.8&&h.nursery.front<4.6)
  assert.equal(h.log.filter(e=>e.type==='fold-beat').length,0)
  tick(h,{},90)
  const beats=h.log.filter(e=>e.type==='fold-beat')
  assert.deepEqual(beats.map(e=>e.beat),[1,2])
  assert.ok(Math.abs(beats[0].t-t-1.46)<.019)
  assert.ok(Math.abs(beats[1].t-beats[0].t-.49)<.019)
  assert.ok(h.goal().quiet)
  assert.equal(h.yaw,yaw);assert.equal(h.pitch,pitch)
  tick(h,{},271)
  assert.equal(h.goal().quiet,false)
  assert.equal(h.stage,'listen')
  assert.equal(h.log.filter(e=>e.type==='tender-fed').length,1)
  assert.equal(h.log.filter(e=>e.type==='guidance').length,1)
  assert.equal(h.log.filter(e=>e.type==='fold-beat').length,4)
  assert.deepEqual(h.memories,[])
})
test('A new follow press or face command calls the guide immediately. Pulse does not wait for the hint.',()=>{
  for(const k of [{follow:true},{face:true}]){
    const h=delivery()
    tick(h);tick(h,k)
    assert.equal(h.goal().quiet,false)
    assert.equal(h.log.at(-1).reason,'input')
  }
  const h=delivery();tick(h,{follow:true},23)
  assert.ok(h.goal().quiet&&h.goal().dist<h.form.reach)
  pulse(h)
  assert.equal(h.stage,'settle')
  assert.ok(h.nursery.age<1.46)
})
test('Swim away, save, return and answer. A delayed beat cannot grant a second exchange.',()=>{
  for(let i=0;i<10;i++){
    const h=delivery()
    tick(h,{z:-1},70+i)
    const copy=new Host(JSON.parse(JSON.stringify(h.save())))
    assert.deepEqual(copy.nursery.save(),h.nursery.save())
    assert.ok(copy.goal().quiet)
    assert.ok(copy.goal().dist>10)
    tick(copy,{},360)
    assert.equal(copy.stage,'listen');assert.equal(copy.goal().quiet,false)
    swim(copy);pulse(copy);assert.equal(copy.stage,'settle')
    tick(copy,{brace:true},12);tick(copy)
    assert.equal(copy.stage,'settle')
    tick(copy,{brace:true,follow:true},124);tick(copy)
    assert.equal(copy.stage,'current')
    assert.ok(!copy.log.some(e=>e.type==='tender-fed'))
    assert.equal(copy.log.filter(e=>e.type==='echo'&&e.id==='fold').length,1)
  }
})
test('The local current decays at distance, yields to brace, and never drags a distant player.',()=>{
  const h=delivery()
  tick(h,{},87)
  const full=h.nursery.flow(places.fold,false)
  assert.ok(full>.7&&h.nursery.flow(places.fold,true)<full*.1)
  assert.equal(h.nursery.flow(places.hub,false),0)
  assert.equal(h.nursery.flow(places.grave,false),0)
})
test('A quiet school moves independently, gathers near a braced Core and reacts to a real pulse front.',()=>{
  const h=delivery()
  tick(h,{},94)
  const twin=new Host(JSON.parse(JSON.stringify(h.save())))
  const initial=twin.nursery.flock[0].p.clone()
  tick(h,{brace:true},148);tick(twin,{},148)
  const mean=a=>a.nursery.flock.reduce((sum,o)=>sum+o.p.distanceTo(a.p),0)/a.nursery.flock.length
  assert.ok(twin.nursery.flock[0].p.distanceTo(initial)>.4)
  assert.ok(mean(h)<mean(twin))
  tick(h,{pulse:true},6);tick(h)
  assert.ok(h.nursery.flock.every(o=>!o.startle))
  tick(h,{},24)
  assert.ok(h.nursery.flock.some(o=>o.startle>.5))
  assert.equal(h.log.filter(e=>e.type==='shoal-scatter'&&e.t>h.nursery.fedAt).length,1)
  tick(h,{},100)
  assert.ok(h.nursery.flock.every(o=>o.startle===0))
  assert.equal(h.nursery.waves.length,0)
})
test('Unassisted swimming and verbs alone carry the seed through the Fold',()=>{
  const h=new Host()
  tick(h,{z:1},48);pulse(h)
  assert.equal(h.stage,'clean')
  tick(h,{brace:true},92);tick(h,{draw:true},69)
  assert.equal(h.stage,'carry')
  for(let i=0;i<180&&h.stage==='carry';i++)tick(h,{z:1})
  assert.equal(h.stage,'listen')
  tick(h,{},145)
  assert.ok(h.goal().quiet&&h.nursery.age>2)
  tick(h,{z:1},49);pulse(h)
  assert.equal(h.stage,'settle')
  tick(h,{brace:true},94);tick(h)
  assert.equal(h.stage,'current')
  assert.ok(h.time-h.nursery.fedAt<7)
  assert.equal(h.yaw,0)
})
