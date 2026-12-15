import {Host,SAVE,version} from './host.js'
import {cells,routes,labels,roots,zones,expressions,colors,profile} from './anatomy.js'
import {View} from './view.js'
import {Sound} from './sound.js'

const el=id=>document.getElementById(id)
const html=(id,s)=>{const n=el(id);if(n.innerHTML!==s)n.innerHTML=s}
const text=(id,s)=>{const n=el(id);if(n.textContent!==s)n.textContent=s}
const color=c=>'#'+c.toString(16).padStart(6,'0')
const cap=s=>s[0].toUpperCase()+s.slice(1)
const keys=new Set(),taps=new Set(),touches=new Map()
let h,view,canSave=true
const audio=new Sound(),canvas=document.querySelector('canvas')
try{h=new Host(JSON.parse(localStorage.getItem(SAVE)))}catch{h=new Host()}
try{view=new View(canvas,h)}catch(err){
  text('loading','The Nursery needs WebGL 2. Open the extracted HTML in a desktop browser with graphics acceleration enabled.')
  throw err
}
let lastSave=0
function save(){
  try{localStorage.setItem(SAVE,JSON.stringify(h.save()));lastSave=h.time}
  catch{canSave=false}
}
function exportLog(){
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify(h.data(),null,2)],{type:'application/json'}))
  a.download='BLOB_Continuous_Host_02_'+Date.now()+'.json';a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
let panel='',hand='keys',picked=0,pending=null,confirmReset=false,untilNeutral=false
let padLast=[],mouseX=0,mouseY=0,stickX=0,stickY=0
function device(d){
  hand=d
  document.body.classList.toggle('touch',d==='touch')
}
if(matchMedia('(pointer:coarse)').matches)device('touch')
const keyboard={pulse:'X',draw:'V',brace:'Q',follow:'G',select:'U',commit:'E',face:'R'}
const gamepad={pulse:'X',draw:'RT',brace:'LT',follow:'RB',select:'LB',commit:'A',face:'R3'}
const touchscreen={pulse:'Pulse',draw:'Absorb',brace:'Stabilize',follow:'Swim',select:'Cycle',commit:'Touch',face:'Look'}
function freeze(){
  h.cancel();touches.clear();taps.clear()
  mouseX=mouseY=stickX=stickY=0
  el('joystick').style.display='none'
  untilNeutral=true
}
function menu(name){
  freeze();save();panel=name;pending=null;confirmReset=false
  el('hud').hidden=!!panel;el('overlay').hidden=!panel
  if(panel)showPanel()
  audio.step(h,[],!!panel)
  document.activeElement?.blur()
}
function showPanel(){
  const game=hand==='pad',title={help:'Swim controls',work:'Core Work',host:'Wounded Nursery',view:'World view',links:'Relationships',inspect:'Core inspection'}
  text('eyebrow',version+'  /  '+cells[h.area][0]);text('heading',title[panel])
  el('reset').hidden=panel!=='help'
  text('reset',confirmReset?'Erase this swim?':'New swim')
  text('extra',panel==='help'?'Core Work':'Controls')
  el('extra').onclick=()=>menu(panel==='help'?'work':'help')
  let s=''
  if(panel==='help'){
    const entries=[
      ['WASD / LS','Swim forward, back or sideways'],
      ['Drag / RS','Look and pitch · C rises, Z dives'],
      ['G / RB','Reveal the next signal and swim toward it'],
      ['R / R3','Face marker · Shift / L3 boosts'],
      ['X / X','Pulse on release · hold for more reach'],
      ['V / RT','Hold Absorb to draw matter in'],
      ['Q / LT','Hold Stabilize to steady or anchor low'],
      ['E / A','Touch when offered · B cancels charge'],
      ['U / LB','Change the highlighted Hub current'],
      ['Q + E / LT + A','Silt grip or drop · X launches · G / RB aims'],
      ['F / Y then ↓','Arrange your Core · N toggles near view'],
      ['Esc / Start','Pause and resume · M toggles sound']
    ]
    s='<p>'+h.goal().text+'</p><dl>'+entries.map(([a,b])=>'<dt>'+a+'</dt><dd>'+b+'</dd>').join('')+'</dl>'+
      '<p>'+(hand==='touch'?'Drag left to swim and right to look. Hold Swim to approach the marker. ':'')+
      (canSave?'Progress saves here automatically.':'Browser storage is unavailable. Keep this tab open.')+' Shift + T exports the current session.</p>'
  }else if(panel==='work'){
    const layout=h.layout.slice()
    if(pending!==null)layout[picked]=pending
    const form=profile(layout)
    s='<p>Choose a component, then move it to a layer. Deep placements conserve energy. Outer placements trade endurance for speed.</p>'+
      '<div class="pieces">'+roots.map((name,i)=>'<button data-root="'+i+'" class="choice '+(picked===i?'chosen':'')+'"><strong style="color:'+color(colors[name])+'">'+cap(name)+'</strong><small>'+zones[h.layout[i]]+'</small></button>').join('')+'</div>'+
      '<div class="pieces">'+zones.map((name,i)=>'<button data-zone="'+i+'" class="slot '+(layout[picked]===i?'chosen':'')+'">'+name+'</button>').join('')+'</div>'+
      '<p><strong>'+expressions[picked][layout[picked]]+'</strong> · '+zones.map((_,i)=>layout.filter(a=>i===a).length).join(' / ')+'</p>'+
      '<p class="stats">Speed '+form.speed.toFixed(1)+' m/s　Recovery '+Math.round(form.recovery*100)+'%/s　Boost cost '+Math.round(form.drain*100)+'%/s　Hold '+form.hold.toFixed(2)+' s</p>'+
      '<p>'+(pending!==null?'Moving '+cap(roots[picked])+' · LT / RT or ↑ ↓ to shift · A or Enter to place.':'← → select · A or Enter to pick up · B or Esc to back out.')+'</p>'
  }else if(panel==='inspect'){
    s='<p>Three roots power the Core. Moving a root changes the way you swim, brace and recover.</p>'+
      '<dl>'+roots.map((id,i)=>'<dt>'+cap(id)+'</dt><dd>'+zones[h.layout[i]]+' · '+expressions[i][h.layout[i]]+'</dd>').join('')+'</dl><button class="inline" id="inspectwork">↓　Core Work</button>'
  }else if(panel==='links'){
    s='<dl>'+routes.map(id=>'<dt>'+labels[id]+'</dt><dd>'+(h.memories.includes(id)?'Returned to the Hub':h.cargo===id?'Carried by your Core':h.route===id?'Reading now':'Unresolved this cycle')+'</dd>').join('')+'</dl><p>Each return weaves a strand back to the Hub. Bring all three to the Comb.</p>'
  }else if(panel==='view'){
    s='<p>Keep the same steering and position while changing your distance from the Core.</p><button id="swap" class="inline">'+(h.near?'Near → Far':'Far → Near')+' · A</button>'
  }else{
    s='<p>Interior Awakening · Cycle '+(h.cycles+1)+'</p><p>'+h.goal().text+'</p><p>Readings returned　'+h.memories.length+' / 3　 ·　 Filters　'+h.filters+' / 6</p>'
  }
  html('content',s)
  el('content').querySelectorAll('[data-root]').forEach(btn=>btn.onclick=()=>{picked=+btn.dataset.root;pending=null;showPanel()})
  el('content').querySelectorAll('[data-zone]').forEach(btn=>btn.onclick=()=>{h.setPiece(picked,+btn.dataset.zone);pending=null;save();showPanel()})
  if(el('swap'))el('swap').onclick=()=>command('ok')
  if(el('inspectwork'))el('inspectwork').onclick=()=>menu('work')
}
function command(c){
  if(c==='pause'){menu(panel?'':'help');return}
  if(!panel){
    if(['work','inspect','links','host','view'].includes(c))menu(c)
    return
  }
  if(c==='back'){
    if(pending!==null){pending=null;showPanel()}
    else menu('')
    return
  }
  if(panel==='help'&&c==='ok')menu('')
  else if(panel==='view'&&c==='ok'){h.near=!h.near;menu('')}
  else if(panel==='inspect'&&c==='down')menu('work')
  else if(panel==='work'){
    if(c==='ok'){
      if(pending===null)pending=h.layout[picked]
      else{h.setPiece(picked,pending);pending=null;save()}
    }else if(pending===null){
      if(c==='left'||c==='right')picked=(picked+(c==='right'?1:2))%3
    }else if(c==='in'||c==='down')pending=Math.max(0,pending-1)
    else if(c==='out'||c==='up')pending=Math.min(2,pending+1)
    showPanel()
  }
}
el('work').onclick=()=>menu('work')
el('menu').onclick=()=>menu('help')
el('resume').onclick=()=>menu('')
el('reset').onclick=()=>{
  if(!confirmReset){confirmReset=true;showPanel();return}
  h=new Host();menu('')
}
el('audio').onclick=()=>{
  audio.muted=!audio.muted
  el('muted').style.display=audio.muted?'block':'none'
  el('audio').setAttribute('aria-label',audio.muted?'Unmute':'Mute')
}
function pause(){
  keys.clear()
  if(!panel)menu('help')
}
window.addEventListener('blur',pause)
window.addEventListener('pagehide',save)
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();pause()})
window.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey)return
  const k=e.code
  if(['Tab','Space','ArrowUp','ArrowDown','ArrowRight','ArrowLeft'].includes(k))e.preventDefault()
  if(e.repeat)return
  device('keys');audio.unlock()
  keys.add(k)
  if(k==='KeyT'&&e.shiftKey){exportLog();return}
  if(k==='KeyM'){el('audio').click();return}
  if(k==='Escape'||k==='Tab'){command(panel?'back':'pause');return}
  if(panel){
    command(({Enter:'ok',KeyE:'ok',KeyB:'back',ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',KeyQ:'in',KeyV:'out',KeyF:'back'})[k]);return
  }
  if(k==='KeyF'||k==='KeyY'){menu(k==='KeyF'?'work':'inspect');return}
  if(k==='KeyN'){h.near=!h.near;return}
  if(!untilNeutral)taps.add(k)
})
window.addEventListener('keyup',e=>keys.delete(e.code))
window.addEventListener('pointerdown',e=>{audio.unlock();device(e.pointerType==='touch'?'touch':'keys')},true)
for(const n of [...document.querySelectorAll('[data-hold]'),canvas]){
  n.onpointerdown=e=>{
    if(panel)return
    n.setPointerCapture(e.pointerId)
    const type=n.dataset.hold||(e.pointerType==='touch'&&e.clientX<innerWidth*.46?'stick':'look')
    touches.set(e.pointerId,{type,x:e.clientX,y:e.clientY})
    if(n!==canvas)taps.add(type)
    if(type==='stick')Object.assign(el('joystick').style,{left:e.clientX+'px',top:e.clientY+'px',display:'block'})
  }
  n.onpointermove=e=>{
    const p=touches.get(e.pointerId)
    if(!p)return
    const x=e.clientX-p.x,y=e.clientY-p.y
    if(p.type==='stick'){
      const d=Math.max(42,Math.hypot(x,y))
      stickX=x/d;stickY=-y/d
      el('joystick').firstElementChild.style.transform='translate('+stickX*32+'px,'+(-stickY*32)+'px)'
    }else if(p.type==='look'){
      mouseX+=x*.005;mouseY-=y*.005;p.x=e.clientX;p.y=e.clientY
    }
  }
  n.onpointerup=n.onpointercancel=n.onlostpointercapture=e=>{
    const p=touches.get(e.pointerId)
    if(p?.type==='stick'){stickX=stickY=0;el('joystick').style.display='none'}
    if(e.type==='pointercancel')h.cancel()
    touches.delete(e.pointerId)
  }
}
window.addEventListener('gamepaddisconnected',()=>{if(hand==='pad')pause()})
function read(){
  const pad=Array.from(navigator.getGamepads?.()||[]).find(p=>p?.mapping==='standard')
  const b=pad?.buttons.map(o=>o.pressed||o.value>.26)||[]
  const axes=pad?.axes.map(n=>Math.sign(n)*Math.max(0,(Math.abs(n)-.16)/.84))||[]
  const hit=i=>b[i]&&!padLast[i]
  const active=b.some(Boolean)||axes.some(n=>Math.abs(n)>.08)
  if(active){device('pad');if(!audio.ctx||audio.ctx.state==='suspended')audio.unlock()}
  let cmd
  if(hit(9))cmd='pause'
  else if(panel){
    for(const [n,c] of Object.entries({0:'ok',1:'back',6:'in',7:'out',12:'up',13:'down',14:'left',15:'right'})){
      if(hit(n)){cmd=c;break}
    }
  }else if(!untilNeutral){
    for(const [n,c] of Object.entries({3:'inspect',12:'host',13:'work',14:'view',15:'links'})){
      if(hit(n)){cmd=c;break}
    }
  }
  padLast=b
  if(cmd)command(cmd)
  if(panel)return {}
  if(untilNeutral){
    taps.clear();mouseX=mouseY=0
    if(!active&&!keys.size&&!touches.size)untilNeutral=false
    return {}
  }
  const key=(k)=>keys.has(k)||taps.has(k)
  const ptr=new Set([...touches.values()].map(p=>p.type))
  const k={
    x:+key('KeyD')-key('KeyA')+(axes[0]||0)+stickX,z:+key('KeyW')-key('KeyS')-(axes[1]||0)+stickY,
    up:+key('KeyC')-key('KeyZ'),lookX:+key('ArrowRight')-key('ArrowLeft')+(axes[2]||0),
    lookY:+key('ArrowUp')-key('ArrowDown')-(axes[3]||0),mouseX,mouseY,
    boost:key('ShiftLeft')||key('ShiftRight')||b[10],cancel:key('KeyB')||b[1]
  }
  for(const [id,i] of Object.entries({pulse:2,brace:6,draw:7,follow:5,face:11,commit:0,select:4})){
    k[id]=!!(key('Key'+keyboard[id])||b[i]||ptr.has(id)||taps.has(id))
  }
  k.pulse||=key('Space')
  taps.clear();mouseX=mouseY=0
  return k
}
function hud(point,k){
  const g=h.goal(),act=g.action
  const map=hand==='touch'?touchscreen:hand==='pad'?gamepad:keyboard
  const key=id=>'<kbd>'+map[id]+'</kbd>'
  const swim='Hold '+key('follow')+' to approach'
  let cue=''
  if(act==='grip'&&g.dist>12)cue='Move within 12 m for a charged launch'
  else if(act==='grip')cue=key('face')+' Aim　'+key('pulse')+' Launch　'+key('brace')+' + '+key('commit')+' Drop'
  else if(h.stage==='sieve'&&h.grain.canDraw(h))cue='Hold '+key('draw')+' to absorb　'+key('brace')+' + '+key('commit')+' to grip'
  else if(h.waitFollow)cue='Release '+key('follow')+(h.stage==='roam'?' to explore':' to choose a current')
  else if(act==='cross')cue='Hold '+key('brace')+' + '+key('follow')+' through the current'
  else if(act==='release')cue='Release '+key('brace')+' now'
  else if(act==='select')cue=key('select')+' Cycle routes　 Hold '+key('follow')+' to swim'
  else if(g.dist>g.radius||['swim','roam'].includes(act))cue=swim
  else if(act==='both')cue='Hold '+key('brace')+' + '+key('draw')+' together'
  else if(act==='pulse')cue=h.charge?'Release '+key('pulse')+' to send a pulse':h.wave?'Listening for an echo…':'Tap '+key('pulse')+' to send a pulse'
  else if(act==='commit')cue='Press '+key('commit')+' to touch'
  else cue='Hold '+key(act)+(act==='brace'?' to stabilize':' to absorb')
  if(h.planted)cue+='　·　Anchored'
  text('place',cells[h.area][0])
  el('mission').hidden=g.quiet
  text('task',g.quiet?'':g.text)
  html('cue',g.quiet?'':cue)
  text('note',h.time<h.until?h.notice:'');el('note').style.opacity=h.time<h.until?'1':'0'
  html('movehint',hand==='pad'?'<span><strong>LS</strong> Swim</span><span><strong>RS</strong> Look</span><span><strong>RB</strong> Follow</span><span><strong>Start</strong> Help</span>':
    '<span><strong>WASD</strong> Swim</span><span><strong>Drag</strong> Look</span><span><strong>G</strong> Follow</span><span><strong>Esc</strong> Controls</span>')
  const visible=h.stage==='choose'||h.route||h.memories.length>0||h.cycles>0
  html('memory',visible?routes.map(id=>{
    const has=h.memories.includes(id),carrying=h.cargo===id
    const mark=has?'◆':carrying?'◈':h.route===id||g.id===id?'◉':'◇'
    return '<b style="color:'+(has||carrying||g.id===id?color(colors[id]):'#aac8d4')+'">'+mark+' '+labels[id]+'</b>'
  }).join(''):'')
  const track=h.charge?h.charge/1.15:h.meter
  el('track').style.opacity=track||['brace','draw','cross','both'].includes(act)?1:0
  el('track').firstElementChild.style.transform='scaleX('+track+')'
  el('reserve').style.transform='scaleX('+h.reserve+')'
  const marker=el('marker'),tag=el('tag')
  marker.hidden=g.quiet||h.stage==='draw'&&h.meter>.45
  const frac=innerWidth<620?16:8
  const gap=point.out?0:Math.min(16,4+42/(g.dist+2))
  marker.style.left=Math.max(frac,Math.min(100-frac,point.x))+'%'
  marker.style.top=Math.max(23,Math.min(74,point.y-gap))+'%'
  marker.querySelector('svg').style.transform=point.out?'rotate('+(point.angle-Math.PI/2)+'rad)':''
  text('tag',labels[g.id]+' · '+Math.round(g.dist)+' m')
  tag.style.color=point.out?'#e7fff9':''
  for(const id of ['draw','pulse','brace']){
    const btn=el(id)
    btn.classList.toggle('hint',!g.quiet&&(id===act||(act==='both'&&id!=='pulse')||(['release','cross'].includes(act)&&id==='brace')))
    btn.classList.toggle('on',!!k[id]);btn.querySelector('kbd').textContent=map[id]
  }
  el('select').hidden=act!=='select'
  el('commit').hidden=act!=='commit'&&h.stage!=='sieve'
  el('face').hidden=!h.grain.held
  el('follow').classList.toggle('on',!!k.follow)
}
let last=performance.now(),wasPaused=false
function frame(now){
  const elapsed=(now-last)/1000,lastPanel=panel
  const dt=Math.max(.001,Math.min(.1,elapsed))
  last=now
  const k=read()
  if(!panel){
    const n=Math.ceil(dt*60)
    for(let i=0;i<n;i++){
      h.step(dt/n,k)
      k.mouseX=k.mouseY=0
    }
    const events=h.events.splice(0)
    if(h.time-lastSave>2.5||events.some(e=>['progress','memory'].includes(e.type)))save()
    audio.step(h,events,false)
    if(!lastPanel&&elapsed>.043&&view.quality>.58){
      if(++view.slow>=35){view.quality=Math.max(.58,view.quality-.15);view.resize();view.slow=0}
    }else view.slow=Math.max(0,view.slow-1)
    hud(view.draw(h,dt,events),k)
    el('loading').hidden=true
  }else if(!wasPaused){audio.step(h,[],true);el('loading').hidden=true}
  wasPaused=!!panel
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
