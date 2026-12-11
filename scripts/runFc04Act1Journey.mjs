import {mkdirSync} from "node:fs";
import {createServer} from 'node:http';
import {extname, resolve, sep} from "node:path";
import { spawn } from 'node:child_process';
import { writeFileSync, readdirSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const [buildPath, evidencePath, mode] = process.argv.slice(2);
if (!buildPath || !evidencePath) throw Error('Usage: node scripts/runFc04Act1Journey.mjs BUILD_DIR NEW_EVIDENCE_DIR [--hub-controls]');
const base = resolve(evidencePath);
const hubControlsOnly = mode === '--hub-controls';
if (mode && !hubControlsOnly) throw Error('Unknown replay mode: ' + mode);
const routeKeys = ['silt','vascular','grave'];
const routeOrder = (process.env.BLOB_HUB_ROUTE_ORDER || routeKeys.join(',')).split(',');
if (routeOrder.length !== routeKeys.length || !routeKeys.every(key => routeOrder.includes(key))) {
  throw Error('BLOB_HUB_ROUTE_ORDER must list silt, vascular and grave once each');
}
mkdirSync(base);
const port = Number(process.env.BLOB_CDP_PORT || 9376);
const serverPort = Number(process.env.BLOB_REPLAY_PORT || 4196);
const endpoint = 'http://127.0.0.1:' + port;
const url = 'http://127.0.0.1:' + serverPort + '/';
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const output = {url, observations: [], downloads: [], errors: []};
let edge, browser, vite, page;
const save = () => writeFileSync(resolve(base, 'journey.json'), JSON.stringify(output,null,2));
async function cdp(address) {
  const socket = new WebSocket(address);
  await new Promise((resolve,reject) => {
    socket.addEventListener('open',resolve,{once:true});
    socket.addEventListener('error',reject,{once:true});
  });
  const pending = new Map(), handlers = new Map();
  let next = 0;
  socket.addEventListener('message', e => {
    const msg = JSON.parse(e.data);
    if (msg.id) {
      const done = pending.get(msg.id);
      if (done) done(msg);
    } else for (const handler of handlers.get(msg.method) ?? []) handler(msg.params);
  });
  return {
    on(method, handler) { handlers.set(method,[...(handlers.get(method) ?? []),handler]); },
    call(method,params={}) {
      return new Promise((resolve,reject) => {
        const id=++next;
        const timeout=setTimeout(() => {pending.delete(id);reject(new Error('CDP timeout ' + method));},45000);
        pending.set(id, msg => {
          clearTimeout(timeout);
          pending.delete(id);
          if(msg.error) reject(new Error(method+' '+JSON.stringify(msg.error))); else resolve(msg.result);
        });
        socket.send(JSON.stringify({id,method,params}));
      });
    },
    close() { socket.close(); }
  };
}


try {
  const staticRoot=resolve(buildPath);
  const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css',
    '.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.wav':'audio/wav','.ogg':'audio/ogg',
    '.mp3':'audio/mpeg','.glb':'model/gltf-binary'};
  vite=createServer((req,res)=>{
    const name=decodeURIComponent(new URL(req.url,url).pathname);
    const file=resolve(staticRoot,'.'+(name==='/'?'/index.html':name));
    if(!file.startsWith(staticRoot+sep)){res.writeHead(403).end();return;}
    try {const data=readFileSync(file);res.writeHead(200,{'content-type':types[extname(file)]||'application/octet-stream'}).end(data);}
    catch {res.writeHead(404).end();}
  });
  await new Promise((done,fail)=>{vite.once('error',fail);vite.listen(serverPort,'127.0.0.1',done);});
  const preload=await fetch(url,{signal:AbortSignal.timeout(8000)});
  output.preflight={status:preload.status,app:(await preload.text()).includes('id="app"')};
  if(!output.preflight.app) throw new Error('Unexpected production index');
  edge=spawn(process.env.BLOB_BROWSER_EXECUTABLE || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',[
    '--headless=new','--no-first-run','--no-default-browser-check','--disable-extensions',
    '--disable-background-networking','--user-data-dir='+resolve(base, 'browser-profile'),
    '--remote-debugging-port='+port,'--use-angle=swiftshader','--enable-unsafe-swiftshader',
    '--window-size=640,360','about:blank'],{windowsHide:true,stdio:'ignore'});
  let version;
  for(let i=0;i<80;i++){try{version=await (await fetch(endpoint+'/json/version')).json();break;}catch{await sleep(250);}}
  if(!version) throw Error('Edge CDP missing');
  browser=await cdp(version.webSocketDebuggerUrl);
  const fileDir=resolve(base, 'downloads');mkdirSync(fileDir,{recursive:true});
  for(const event of ['Browser.downloadWillBegin','Browser.downloadProgress'])
    browser.on(event,data=>{output.downloads.push({event,...data});save();});
  await browser.call('Browser.setDownloadBehavior',{behavior:'allow',downloadPath:fileDir,eventsEnabled:true});
  const tabs=await (await fetch(endpoint+'/json/list')).json();
  page=await cdp(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);
  const evaluate=async expression=>{
    const r=await page.call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});
    if(r.exceptionDetails) throw Error(r.exceptionDetails.exception?.description??r.exceptionDetails.text);
    return r.result.value;
  };
  await page.call('Runtime.enable');
  await page.call('Page.enable');
  await page.call('Debugger.enable');
  const moduleFile=readdirSync(resolve(staticRoot,'assets')).find(name=>/^index-.*\.js$/.test(name));
  const source=readFileSync(resolve(staticRoot,'assets',moduleFile),'utf8');
  const label=source.lastIndexOf('Stabilized Aim + Local Contact Proof');
  const startup=/([A-Za-z_$][\w$]*)\.start\(\)\.then/.exec(source.slice(label,label+250));
  if(!startup) throw Error('Production runtime entry could not be observed');
  const p=label+startup.index;
  const lineNumber=source.slice(0,p).split('\n').length-1;
  const columnNumber=p-source.lastIndexOf('\n',p-1)-1;
  await page.call('Debugger.setBreakpointByUrl',{url:url+'assets/'+moduleFile,lineNumber,columnNumber});
  page.on('Debugger.paused',async ev=>{
    try {
      const witness=await page.call('Debugger.evaluateOnCallFrame',{callFrameId:ev.callFrames[0].callFrameId,
        expression:'globalThis.__FC04I='+startup[1]+'; true',returnByValue:true});
      output.runtimeObserved=!witness.exceptionDetails;
    } catch(e) {output.errors.push(String(e));}
    finally {await page.call('Debugger.resume').catch(()=>{});await page.call('Debugger.disable').catch(()=>{});}
  });
  page.on('Runtime.exceptionThrown', ev=>{output.errors.push(ev.exceptionDetails.exception?.description??ev.exceptionDetails.text);});
  await page.call('Page.addScriptToEvaluateOnNewDocument',{source:
    "const buttons=Array.from({length:17},()=>({pressed:false,value:0}));window.fcPad={id:'FC04-I synthetic standard input',index:0,connected:true,mapping:'standard',axes:[0,0,0,0],buttons,timestamp:0};Object.defineProperty(navigator,'getGamepads',{value:()=>[window.fcPad]});"});
  await page.call('Page.bringToFront');
  output.navigation=await page.call('Page.navigate',{url});
  if(output.navigation.errorText) throw Error(output.navigation.errorText);
  const state=()=>evaluate("(()=>{const r=window.__FC04I,f=r?.frameState,m=f?.interactionMaterial,i=f?.input;return {ready:r?.isRunning,canvas:!!document.querySelector('canvas'),path:location.pathname,frame:f?.frame,cell:f?.activeCellId,act:f?.actRuntime?.actId,mount:f?.actRuntime?.mountSequence,time:f?.runtimeSeconds,profile:i?.interactionControl?.profile,status:f?.statusPage?.open,tab:f?.statusPage?.activeTab,near:f?.cameraControl?.nearWorld?.selected,inspection:f?.inspectionCamera?.active,work:f?.inspectionCamera?.coreWorkActive,position:r?.playerCore?.position.toArray(),selection:f?.targeting?.interactionSelection?.selectedId,held:m?.selection?.held,launch:m?.lastLaunch,contacts:m?.receipts?.contacts??[],quantity:m?.inventory?.totalQuantity,progress:f?.surfaceWakeGameplay?.materialPassageOpen,errorCounts:r?.registry?.errorCounts?.size,objective:document.querySelector('#playtest-hud')?.innerText?.slice(0,400)}})()");
  let current;
  for(let i=0;i<48;i++){current=await state();if(current.ready&&current.profile==='fc04'&&current.act==='I')break;await sleep(350);}
  output.boot=current;save();
  if(!current?.ready||current.act!=='I'||current.cell!=='CELL_MEMBRANE_NURSERY_001') throw Error('No normal startup witness');
  // Keep native input handlers, ownership, and registration order. The clock here
  // supplies a fixed test cadence after a real rendered startup on software GPU.
  output.pacing='Rendered production startup; ordinary standard Gamepad inputs and production registry at 12.5 ms with the native asynchronous transition-preparation coordinator.';
  const startPilot = (routeOrder, hubControlsOnly) => {
    const r=window.__FC04I, f=r.frameState, pad=window.fcPad, dt=0.0125;
    r.renderer.setAnimationLoop(null);
    const button=(i,down)=>{pad.buttons[i]={value:Number(down),pressed:Boolean(down)};};
    const neutral=()=>{pad.axes=[0,0,0,0];};
    const ticks=n=>{
      for(let i=0;i<n;i++){
        f.frame=++r.frame;
        f.runtimeSeconds+=dt;
        f.runtimeSimulationSubstepIndex=0;
        f.runtimeSimulationSubstepCount=1;
        f.runtimeSimulationSubstepSeconds=dt;
        r.registry.update(dt,f);
        r.updateCamera(dt);
        r.firstSliceTransitionCoordinator.update(dt,f,dt);
        captureMount();
      }
    };
    const tap=i=>{button(i,true);ticks(1);button(i,false);ticks(2);};
    const point=obj=>obj?.toArray?.();
    const distance=target=>target ? Math.hypot(...target.map((x,i)=>x-r.playerCore.position.toArray()[i])) : Infinity;
    const steer=(target,stop=0.52,maxTravel=0.7)=>{
      if(!target || distance(target)<stop){neutral();return;}
      const p=r.playerCore.position.toArray(), direction=target.map((x,k)=>x-p[k]);
      const length=Math.hypot(...direction);
      const [x,y,z]=direction.map(q=>q/length);
      const [a,b,c]=r.camera.getWorldDirection(r.playerCore.position.clone()).toArray();
      const deltaYaw=Math.atan2(-x,-z)-Math.atan2(-a,-c);
      const yaw=Math.atan2(Math.sin(deltaYaw),Math.cos(deltaYaw));
      const pitch=Math.asin(b)-Math.asin(y);
      const travel=Math.min(maxTravel,length*0.6);
      const clip=q=>Math.max(-0.76,Math.min(0.76,q));
      pad.axes=[travel*(-c*x+a*z)/(Math.hypot(a,c)||1),-travel*(a*x+b*y+c*z),clip(yaw*1.9),clip(pitch*1.7)];
    };
    // Use damped standard-stick flight in the pocket and on the return.
    // The native owner still decides range, acceptance and crossing.
    const approach=(target,stop=0.18,speed=0.72)=>{
      if(!target){neutral();return;}
      const pos=point(r.playerCore.position);
      const velocity=f.playerKinematics?.velocity ?? {};
      const drift=[velocity.x??0,velocity.y??0,velocity.z??0];
      const delta=target.map((x,i)=>x-pos[i]);
      const separation=Math.hypot(...delta);
      const correction=delta.map((x,i)=>x-drift[i]*0.24);
      const magnitude=Math.hypot(...correction);
      if(magnitude<stop && separation<stop*1.5){neutral();return;}
      const corrected=pos.map((x,i)=>x+correction[i]/Math.max(0.001,magnitude)*Math.max(0.48,magnitude));
      steer(corrected,0.01,speed);
    };
    const wake=r.surfaceWakeGameplaySystem;
    const fold=r.surfaceWakeLayeredInteractionSystem;
    const packet=()=>wake?.packetActive ? point(wake.packetRoot.getWorldPosition(r.playerCore.position.clone())) : null;
    let siltWaypoint=0;
    let bestAppetiteApproach=null;
    const approaches = {};
    const offers = [];
    const returns = [];
    const modalWitnesses = [];
    let combApproachStaged = false;
    const mountSequence = [];
    const world = obj => point(obj?.getWorldPosition(r.playerCore.position.clone()));
    const rooted = (route, progress) => point(route.root.localToWorld(route.pathCurve.getPointAt(progress)));
    const returned = name => Boolean(f.act1RouteHistory?.[name+'Returned']);
    let lastMount = '';
    function captureMount() {
      const mount = f.actRuntime;
      if (!mount?.active || mount.cellId!==f.activeCellId) return;
      const id = mount.cellId + ':' + mount.mountSequence;
      if (lastMount === id) return;
      lastMount = id;
      mountSequence.push({cell:mount.cellId,seq:mount.mountSequence,act:mount.actId,frame:f.frame,time:f.runtimeSeconds});
      const history=f.act1RouteHistory ?? {};
      if(f.activeCellId==='CELL_SIGNAL_CHORUS_NERVE_001') {
        returns.push({frame:f.frame,history:Object.fromEntries(Object.entries(history).filter(([key]) =>
          /^(silt|vascular|grave|hubThreeRoute)/.test(key) && typeof history[key] !== 'object'))});
      }
    }
    const stats={gravePulseOffers:0,vascularPulseOffers:0,combPulseOffers:0,hubCommits:0,siltPulseOffers:0,packetPulseOffers:0,absorbOffers:0,foldPulseOffers:0,scarPulseOffers:0,guidePulseOffers:0,layeredPulseOffers:0};
    const detail=()=>{
      const guide=f.guideThresholdLayeredInteraction;
      const silt=f.siltPressureRoute;
      const vascular=r.vascularRhythmRouteSystem;
      const grave=r.graveMemoryRouteSystem;
      const comb=f.combThresholdPlayable;
      const history=f.act1RouteHistory ?? {};
      const commit=f.hubRouteCommit;
      const returnState=Object.values(f.localCellBoundaryMorphById??{}).find(row=>row.sourceCellId==='CELL_SILT_PRESSURE_ROUTE_001' && row.direction==='return');
      const current=r.guideThresholdGameplaySystem;
      return {frame:f.frame,time:f.runtimeSeconds,act:f.actRuntime?.actId,cell:f.activeCellId,
        mount:f.actRuntime?.mountSequence,position:point(r.playerCore.position),packet:packet(),
        packetRead:wake?.packetPulseRead,packetPurity:wake?.packetPurity,
        safeMaterialCycles:wake?.playerAuthoredSuccessfulCycleCount,passageOpen:wake?.materialPassageOpen,
        fold: {stage:fold?.stageIndex,available:fold?.foldAvailable,done:fold?.completed,distance:fold?.focusDistance,
          state:fold?.lastInteraction},morph:{phase:f.localCellMorph?.phase,done:f.localCellMorph?.completed,progress:f.localCellMorph?.progress},
        secondMorph:{phase:f.secondLocalCellMorph?.phase,done:f.secondLocalCellMorph?.completed,progress:f.secondLocalCellMorph?.progress},
        hub:{active:f.hubChamberFoundation?.active,offer:commit?.available?commit.routeId:null,approaches,prepared:f.transitionContinuity?.hubToSiltPlayableReady, jobsRemaining:f.transitionContinuity?.remainingJobCount},
        routeHistory:Object.fromEntries(Object.entries(history).filter(([key]) =>
          /^(silt|vascular|grave|hubThreeRoute|comb|aperture)/.test(key) && typeof history[key] !== 'object')),
        vascular:vascular?.active?{reads:vascular.lockedCadenceReads,ready:vascular.currentRelationshipReady,
          pathProgress:vascular.pathProgress,currentDistance:vascular.pathDistance,returnReady:vascular.returnFoldReady,
          synchronization:vascular.synchronization,turbulence:vascular.turbulence,state:vascular.lastInteraction}:null,
        grave:grave?.active?{reads:[...grave.readObjects],stabilized:grave.siltStabilized,
          transferReady:grave.safeTransferReady(),transfer:grave.safeTransferProgress,returnReady:grave.returnFoldReady,
          nearest:grave.nearestAuthoredObject()?.id,state:grave.lastInteraction}:null,
        comb:comb?.active?{band:comb.currentBandNumber,reads:comb.successfulFilterReads,
          requiredReads:comb.requiredFilterReads,sealReady:comb.membraneReady,completed:comb.challengeComplete,
          aperturePrepared:f.transitionContinuity?.combToApertureArrivalReady,state:comb.lastInteraction}:null,
        silt:silt?.active?{pressureRead:silt.pressureRead,ribsReleased:silt.ribsReleased,absorbed:silt.safeMatterAbsorbed,
          ready:silt.returnFoldReady,armed:returnState?.proximityReturnGuard?.armed,range:silt.returnFoldDistance,
          livingQuantity:silt.materialInteraction?.inventory?.totalQuantity,waypoint:siltWaypoint,
          bestAppetiteApproach,maxDepth:r.siltPressureRouteSystem.maxDepthProgress,
          boundary:f.physicalFeel?.movementBounds,activeAbsorb:f.input?.absorbHeld,
          safeDraw:r.siltPressureRouteSystem.safeAbsorbSeconds,
          pathProgress:silt.pathProgress,pathDistance:silt.pathDistance,pressureState:r.siltPressureRouteSystem.lastInteraction}:null,
        current:{path:current?.pathProgress,maxPath:current?.maxPathProgress,pulseReads:current?.pulseReads,
          distance:current?.corridorDistance,familiarity:current?.familiarity,state:current?.lastAction},
        guide: guide ? {active:guide.active,
          stage:guide.stageIndex,done:guide.completed,state:guide.lastInteraction,path:guide.pathProgress,hold:guide.resonanceHold,alignment:guide.alignmentProgress,distance:guide.corridorDistance,travel:guide.traversalProgress}:null,
        guideGate:f.guideThresholdGameplay?.triggerReady,
        objective:document.querySelector('#playtest-hud')?.innerText?.slice(0,280)};
    };
    const surface=()=>{
      if (!wake.materialPassageOpen) {
        const target=packet(), d=distance(target);
        if(!target){button(6,false);neutral();ticks(15);}
        else if (!wake.packetPulseRead && d<3.15) {neutral();tap(2);stats.packetPulseOffers++;}
        else if (wake.packetPulseRead && wake.packetPurity>=0.68 && d<1.13) {
          neutral();button(7,true);ticks(7);button(7,false);stats.absorbOffers++;
        } else {
          button(6,Boolean(wake.packetPulseRead&&wake.packetPurity<0.68&&d<1.65&&wake.packetProgress>=0.29&&wake.packetProgress<=0.75));
          steer(target,0.06);ticks(7);button(6,false);
        }
        return;
      }
      if(fold.completed) {
        button(6,false);
        const morph=f.localCellMorph;
        if(!morph?.destinationSpawned && morph?.triggerReady && stats.scarPulseOffers<8){
          neutral();tap(2);stats.scarPulseOffers++;
        } else if(!morph?.triggerReady) {
          const chemical=r.chemObjectSystem.objects.find(item=>item.id==='scar_contamination_plate_001');
          steer(point(chemical?.root?.position));
        } else neutral();
        ticks(14);
        return;
      }
      steer(point(fold.anchor));
      button(6,fold.stageIndex===2 || fold.stageIndex===3);
      if(fold.stageIndex===1 && fold.focusDistance<2.27){tap(2);stats.foldPulseOffers++;}
      ticks(9);
    };
    const scar=()=>{
      const current=r.guideThresholdGameplaySystem;
      const guide=r.guideThresholdLayeredInteractionSystem;
      if(!current?.triggerReady && current?.path) {
        const progress=current.pathProgress ?? 0;
        const pointAhead=current.path.getPoint(Math.min(0.92,progress+0.11));
        steer(point(pointAhead),0.09,0.45);
        button(6,Boolean(current.pulseReads && current.corridorDistance<1.30));
        if(!current.pulseReads && current.corridorDistance<1.65){
          tap(2);stats.guidePulseOffers++;
        }
      } else if(guide?.path && !guide.completed) {
        const approach=point(guide.path.getPoint(0.13));
        if(guide.stageIndex<=1)steer(approach,0.25,0.43);
        else if(guide.stageIndex<=3) {
          const progress=guide.pathProgress;
          const nearEnd=progress>0.9 && guide.resonanceHold<0.92;
          const next=nearEnd ? 0.70 : Math.min(0.985,Math.max(0.26,progress+0.20));
          steer(point(guide.path.getPoint(next)),0.05,guide.stageIndex===2?0.32:0.40);
        } else steer(point(guide.pathPoints.at(-1)),0.18,0.35);
        button(6,guide.stageIndex===3 || guide.stageIndex===4
          || (guide.stageIndex===5 && !guide.settleZoneReady && !guide.settleReleaseArmed && !guide.settleLatched));
        if(guide.stageIndex===1 && guide.focusDistance<2.65 && distance(approach)<0.67){
          tap(2);stats.layeredPulseOffers++;
        }
      } else {button(6,false);neutral();}
      ticks(11);
    };
    function inspectHubControls() {
      neutral();
      button(6,false);
      button(7,false);
      const modes=[[12,'Host'],[13,'Core'],[14,'View'],[15,'Relationships']];
      for(const [control,tab] of modes) {
        tap(control);
        modalWitnesses.push({action:'open_'+tab,cell:f.activeCellId,tab:f.statusPage?.activeTab,open:f.statusPage?.open});
        if(f.statusPage?.open && tab==='View') {
          const before=f.cameraControl?.nearWorld?.selected;
          const mount=f.actRuntime?.mountSequence;
          tap(0);
          const toggled=f.cameraControl?.nearWorld?.selected;
          // Applying the View action closes its menu. The return toggle is
          // another View action, entered through the same D-pad edge.
          if(!f.statusPage?.open)tap(control);
          tap(0);
          modalWitnesses.push({action:'near_far_roundtrip',cell:f.activeCellId,before,toggled,
            after:f.cameraControl?.nearWorld?.selected,sameMount:mount===f.actRuntime?.mountSequence});
        }
        if(f.statusPage?.open)tap(1);
      }
    }
    const gateIds = {
      silt:'hub_to_silt_burrow_route', vascular:'hub_to_vascular_route',
      grave:'hub_to_grave_memory_route', comb:'hub_to_comb_threshold'
    };
    const hub=()=>{
      const foundation=f.hubChamberFoundation;
      if(hubControlsOnly) {
        neutral();
        if(foundation?.active)inspectHubControls();
        else ticks(11);
        return;
      }
      const route=routeOrder.find(name=>!returned(name)) ?? 'comb';
      const entry=[...(foundation?.routes??[]),...(foundation?.thresholds??[])]
        .find(item=>item.gateId===gateIds[route]);
      const offer=f.hubRouteCommit;
      if(entry && foundation.active && !f.localCellBoundaryMorph?.activeRecipeId) {
        const reading={frame:f.frame,distance:entry.distanceToPlayer,position:entry.position,
          reason:r.hubInvestigationGameplaySystem.routeEntryBlocker(entry,f),selectionRadius:offer?.selectionRadius};
        if(!approaches[route] || reading.distance<approaches[route].distance) approaches[route]=reading;
        if(route==='comb'){
          // The Comb selector is close to the older remembered Scar fold.
          // Swim around its approach, then wait inside the Comb offer range.
          const [x,y,z]=entry.position;
          const side=[x+1.58,y+0.46,z-2.12];
          if(distance(side)<0.69)combApproachStaged=true;
          const target=combApproachStaged ? [x+1.48,y+0.45,z+0.27] : side;
          approach(target,0.27,0.43);
          if(combApproachStaged && !modalWitnesses.length && distance(target)<0.65)inspectHubControls();
        } else {
          approach(entry.position,0.45,0.44);
        }
        if(f.hubRouteCommit?.available && f.hubRouteCommit.routeId===entry.id){
          offers.push({frame:f.frame,gate:offer.gateId,id:offer.routeId,distance:offer.distance,range:offer.selectionRadius});
          tap(0);stats.hubCommits++;
        }
      } else neutral();
      ticks(11);
    };
    const silt=()=>{
      const route=r.siltPressureRouteSystem;
      button(6,false);
      button(7,false);
      if (!route.ribsReleased) {
        const pressure=route.recipe.pressure;
        const readProgress=(pressure.readProgressMin+pressure.readProgressMax)/2;
        const band=rooted(route,readProgress);
        const inBand=route.pathProgress>=pressure.readProgressMin && route.pathProgress<=pressure.readProgressMax
          && route.pathDistance<pressure.pulseReadRangeFromPassage*0.85;
        if(inBand)neutral();
        else steer(band,0.07,0.62);
        button(6,inBand);
        if(route.pressureRelationshipReady && !route.pressureRead){
          tap(2);stats.siltPulseOffers++;
        }
      } else if(!route.safeMatterAbsorbed) {
        const waypoints=[[0.95,-0.68,-5.15],[-1.35,-1.02,-7.95],[1.55,-0.62,-10.85]];
        const target=siltWaypoint<waypoints.length
          ? point(route.root.localToWorld(r.playerCore.position.clone().fromArray(waypoints[siltWaypoint])))
          : world(route.safePacket);
        if(siltWaypoint<waypoints.length && distance(target)<0.60)siltWaypoint++;
        approach(target);
        if(siltWaypoint>=waypoints.length){
          const safe=route.safePacketDistance;
          const dense=route.nearestDenseDistance;
          if(Number.isFinite(safe) && (!bestAppetiteApproach || safe<bestAppetiteApproach.safe)){
            bestAppetiteApproach={safe,dense,position:point(r.playerCore.position),packet:world(route.safePacket),frame:f.frame};
          }
          const appetite=route.recipe.appetite;
          button(7,safe<=appetite.safeAbsorbRange && safe+appetite.selectionDistanceAdvantage<dense);
        }
      } else if (route.returnFoldReady) {
        const target=route.pathProgress>0.11
          ? point(route.root.localToWorld(route.pathCurve.getPointAt(Math.max(0.03,route.pathProgress-0.13))))
          : world(route.returnFold);
        approach(target,0.12);
      } else {
        const minDepth=route.recipe.completion.minimumDeepProgress;
        const ahead=Math.min(0.90,Math.max(0.67,route.pathProgress+0.12));
        if(route.maxDepthProgress<minDepth)approach(point(route.root.localToWorld(route.pathCurve.getPointAt(ahead))));
        else neutral();
      }
      ticks(9);
    };
    const backedUpFold = (route, position) => {
      const target=route.pathProgress>0.11 ? rooted(route,Math.max(0.03,route.pathProgress-0.13)) : position;
      approach(target,0.12);
    };
    const vascular=()=>{
      const route=r.vascularRhythmRouteSystem;
      if (!route.active) {neutral();ticks(8);return;}
      if (route.returnFoldReady) {
        button(6,false);
        backedUpFold(route,point(route.returnPosition));
      } else {
        const valves=route.recipe.anatomy.valveProgress;
        const reads=route.lockedCadenceReads;
        const target=rooted(route,valves[Math.min(reads,valves.length-1)]);
        approach(target,0.20);
        button(6,true);
        if(reads<route.recipe.cadence.requiredReads && route.currentRelationshipReady) {
          tap(2);stats.vascularPulseOffers++;
        }
      }
      ticks(9);
    };
    const grave=()=>{
      const route=r.graveMemoryRouteSystem;
      if (!route.active) {neutral();ticks(8);return;}
      const interaction=route.recipe.interaction;
      if (route.completed) {
        button(6,false);button(7,false);
        if(route.returnFoldReady)approach(point(route.returnPosition),0.12);
        else neutral();
      } else {
        const unread=interaction.requiredReadObjects.find(id=>!route.readObjects.has(id));
        const id=unread ?? 'residue_silt_cloud_001';
        const target=world(route.objectItems.get(id)?.root);
        const nearest=route.nearestAuthoredObject();
        approach(target,0.16,0.63);
        const canTransfer=!unread && nearest?.id===id && nearest.distance<interaction.safeTransferRange
          && route.safeTransferReady();
        button(6,!unread&&!canTransfer);
        button(7,canTransfer);
        if(unread && nearest?.id===id && nearest.distance<interaction.pulseRange-0.15){
          tap(2);stats.gravePulseOffers++;
        }
      }
      ticks(9);
    };
    const comb=()=>{
      const route=r.combThresholdPlayableSystem;
      const state=f.combThresholdPlayable;
      if (!route.active || !state?.active) {neutral();ticks(8);return;}
      const foundation=f.combThresholdFoundation;
      if(state.successfulFilterReads<state.requiredFilterReads){
        const target=point(route.entryAnchor.clone().add({x:0,y:0,z:state.activeBandZ}));
        approach(target,0.15,0.57);
        button(6,true);
        if(state.inActiveBand && state.memoryCentered && state.stabilizeHeld && state.cadenceOpen){
          tap(2);stats.combPulseOffers++;
        }
      } else {
        const seal=foundation?.apertureSealPosition;
        approach(seal?[seal.x,seal.y,seal.z]:null,0.15,0.55);
        button(6,true);
        const boundary=f.localCellBoundaryMorphById?.comb_to_aperture;
        const crossingReady=boundary?.ready===true || f.firstSliceGates?.comb_to_aperture_fields?.crossable===true;
        if((!state.challengeComplete && state.membraneReady)
          || (state.challengeComplete && !f.localCellBoundaryMorph?.activeRecipeId
            && (crossingReady || (foundation?.apertureViewOpened && state.atFinalSeal
              && f.transitionContinuity?.combToApertureArrivalReady)))) {
          tap(2);stats.combPulseOffers++;
        }
      }
      ticks(8);
    };
    const routes=new Map([['CELL_MEMBRANE_NURSERY_001',surface],['CELL_SCAR_FLOW_FOLD_001',scar],
      ['CELL_SIGNAL_CHORUS_NERVE_001',hub],['CELL_SILT_PRESSURE_ROUTE_001',silt],
      ['CELL_GRAVE_MEMORY_RESIDUE_BED_001',grave],['CELL_VASCULAR_RHYTHM_ROUTE_001',vascular],
      ['CELL_COMB_THRESHOLD_FILTER_001',comb]]);
    const canAdvance=()=>routes.has(f.activeCellId) && !(hubControlsOnly && modalWitnesses.length>0);
    captureMount();
    window.journeyPilot={detail,stats,offers,returns,mountSequence,modalWitnesses,button,ticks,neutral,tap,steer,canAdvance,
      advance(n){
        for(let i=0;i<n && canAdvance();i++){
          routes.get(f.activeCellId)();
        }
        return detail();
      }};
    return detail();
  };
  output.observations.push(await evaluate('('+startPilot.toString()+')('+JSON.stringify(routeOrder)+','+JSON.stringify(hubControlsOnly)+')'));
  save();
  for(let i=0;i<145;i++){
    const witness=await evaluate('window.journeyPilot.advance(20)');
    await sleep(40);
    output.observations.push(witness);
    save();
    if(!await evaluate('window.journeyPilot.canAdvance()'))break;
  }
  output.stats=await evaluate('window.journeyPilot.stats');
  output.routeOrder=routeOrder;
  output.commits=await evaluate('window.journeyPilot.offers');
  output.returns=await evaluate('window.journeyPilot.returns');
  output.mounts=await evaluate('window.journeyPilot.mountSequence');
  output.modalWitnesses=await evaluate('window.journeyPilot.modalWitnesses');
  await evaluate('window.journeyPilot.button(6,false);window.journeyPilot.button(7,false);window.journeyPilot.neutral();window.journeyPilot.ticks(3)');
  output.terminal=await evaluate('window.journeyPilot.detail()');
  const view=output.modalWitnesses.find(row=>row.action==='near_far_roundtrip');
  const menuTabs=output.modalWitnesses.filter(row=>row.action.startsWith('open_') && row.open===true);
  const hubControlsPassed=output.terminal.hub?.active && menuTabs.length===4 && view?.before===false
    && view.toggled===true && view.after===false && view.sameMount;
  const apertureReached=output.terminal.cell==='CELL_APERTURE_FIELDS_ARRIVAL_001'
    && output.terminal.act==='I'
    && routeKeys.every(key=>output.terminal.routeHistory[key+'Returned']);
  output.verdict=hubControlsOnly
    ? (hubControlsPassed?'hub_controls_passed':'partial')
    : (apertureReached?'aperture_reached':'partial');
  if(output.verdict==='partial')process.exitCode=2;
  save();
  await page.call('Input.dispatchKeyEvent',{type:'keyDown',key:'T',code:'KeyT',windowsVirtualKeyCode:84,modifiers:8});
  await page.call('Input.dispatchKeyEvent',{type:'keyUp',key:'T',code:'KeyT',windowsVirtualKeyCode:84,modifiers:8});
  for(let i=0;i<35;i++){
    if(output.downloads.some(row=>row.state==='completed'))break;
    await sleep(250);
  }
  const name=readdirSync(fileDir).find(x=>x.endsWith('.json'));
  if(!name) throw Error('Shift+T did not yield a saved JSON');
  const payload=readFileSync(resolve(fileDir,name));
  output.telemetry={file:name,bytes:payload.length,sha256:createHash('sha256').update(payload).digest('hex'),
    keys:Object.keys(JSON.parse(payload))};
  save();
  console.log(JSON.stringify({terminal:output.terminal,stats:output.stats,telemetry:output.telemetry},null,2));
} catch (error) {output.errors.push(error.stack);save();console.error(error);process.exitCode=1;}
finally {
  if(page) page.close();
  if(browser){await browser.call('Browser.close').catch(()=>{});browser.close();}
  if(edge?.pid) edge.kill();
  if(vite) await new Promise(done=>vite.close(done));
}
