import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import * as THREE from "three";
import { GameRuntime } from "../src/core/GameRuntime.js";
import { SystemRegistry } from "../src/core/SystemRegistry.js";
import { SessionTelemetrySystem } from "../src/core/SessionTelemetrySystem.js";
import { InputSystem } from "../src/input/InputSystem.js";
import { ActDevelopmentNavigation } from "../src/modes/ActDevelopmentNavigation.js";
import { MIRROR_CELL, MIRROR_ORIGIN, SURFACE_CELL } from "../src/modes/ActDevelopment.js";
import { ModeController } from "../src/modes/ModeController.js";
import { PlayerMovementController } from "../src/player/PlayerMovementController.js";
import { CoreRadialPerformanceSystem } from "../src/player/CoreRadialPerformanceSystem.js";
import { Fc04VisualDevelopmentSystem } from "../src/presentation/Fc04VisualDevelopmentSystem.js";
import { MirrorMaterialSystem } from "../src/routes/MirrorMaterialSystem.js";
import { SiltPressureRouteSystem } from "../src/routes/SiltPressureRouteSystem.js";
import { TargetingSystem } from "../src/targeting/TargetingSystem.js";
import { StatusPageSystem } from "../src/ui/StatusPageSystem.js";
import { RegionRegistry } from "../src/world/RegionRegistry.js";

const profile = JSON.parse(readFileSync(new URL("../public/data/runtime/act1RuntimeProfile_HC016M.json", import.meta.url)));
const dt = 0.0125;
const hostId = "HOST_ALPHA_WOUNDED_NURSERY";
const mode = { id: "surface_wake", displayName: "Surface Wake", movementMode: "landing" };
const unitId = "mirror-specimen-01";

function mounted(t, { withMovement = false } = {}) {
  const scene = new THREE.Scene();
  const player = new THREE.Group();
  const camera = new THREE.PerspectiveCamera();
  scene.add(player, camera);
  function frameCamera(origin) {
    camera.position.fromArray(origin).add(new THREE.Vector3(0, 0, 6));
    camera.lookAt(...origin);
    camera.updateMatrixWorld(true);
  }
  frameCamera(player.position.toArray());
  const frame = { activeCellId: SURFACE_CELL, activeHostId: hostId, frame: 0, runtimeSeconds: 0,
    input: {}, playerComposition: { nutrient: 0.2 }, coreEngine: { phaseCount: 3 } };
  const nav = new ActDevelopmentNavigation({ player, captureCamera: () => camera.position.toArray(),
    restoreCamera: position => camera.position.fromArray(position), mountMovement: frameCamera });
  const controller = new ModeController({
    regionRegistry: { getByRuntimeCellId: cell => cell === SURFACE_CELL ? mode : null },
    cameraProfileRegistry: { get: () => null }, visualLanguageRegistry: { get: () => null },
    frameState: frame, runtimeProfile: profile, actDevelopmentNavigation: nav
  });
  const mirror = new MirrorMaterialSystem({ scene, camera, playerRoot: player, frameState: frame, recipeDataSystem: {data:{}} });
  const target = new TargetingSystem({scene,camera,playerRoot:player,frameState:frame,chemObjectSystem:{objects:[]},
    readMaterialCandidates: state => mirror.readInteractionCandidates(state)});
  const input = new InputSystem({universalInteraction:true,nearWorldExperiment:true,flowExperiment:true});
  input.init=()=>{};
  const buttons = Array.from({ length: 17 }, () => ({ value:0, pressed:false }));
  const pad={id:"standard pad",index:0,connected:true,mapping:"standard",axes:[0,0,0,0],buttons};
  t.mock.getter(globalThis,"navigator",()=>({getGamepads:()=>[pad]}));
  const status=new StatusPageSystem({appRoot:{},frameState:frame});
  status.init=()=>status.publish(frame);
  const observer=new SessionTelemetrySystem({frameState:frame});
  observer.init=()=>{};
  const visuals=new Fc04VisualDevelopmentSystem({scene,frameState:frame});
  const radial=new CoreRadialPerformanceSystem({frameState:frame,playerRoot:player});
  const registry=new SystemRegistry();
  const movement = withMovement ? new PlayerMovementController({ playerRoot: player, camera, frameState: frame,
    localCellRecipe: JSON.parse(readFileSync(new URL("../public/data/world/localCellRecipes.json", import.meta.url)))
      .find(cell => cell.id === SURFACE_CELL) }) : null;
  const members=new Set(["input","modeController","statusPageSystem","targetingSystem","mirrorMaterialSystem",
    "coreRadialPerformanceSystem","fc04VisualDevelopmentSystem","sessionTelemetrySystem"]);
  if (movement) members.add("playerMovement");
  GameRuntime.prototype.registerRuntimeSystems.call({
    registry:{register(id, system, options){if(members.has(id)) registry.register(id,system,options);}},
    inputSystem:input,modeController:controller,statusPageSystem:status,targetingSystem:target,mirrorMaterialSystem:mirror,
    coreRadialPerformanceSystem:radial,fc04VisualDevelopmentSystem:visuals,sessionTelemetrySystem:observer,playerMovementController:movement
  });
  function step(count=1) {
    for(let i=0;i<count;i++){
      frame.frame++;
      frame.runtimeSeconds+=dt;
      frame.runtimeSimulationSubstepIndex=0;
      frame.runtimeSimulationSubstepCount=1;
      frame.runtimeSimulationSubstepSeconds=dt;
      registry.update(dt,frame);
    }
  }
  function press(i,down) {buttons[i]={value:Number(down),pressed:down};}
  function tap(i){press(i,true);step();press(i,false);step(2);}
  function visit(){
    tap(15);
    assert.equal(frame.statusPage.activeTab,"Relationships");
    assert.equal(frame.statusPage.open,true);
    tap(0);
    assert.equal(frame.statusPage.open,false);
  }
  function acquire(){
    tap(4);
    press(6,true);
    tap(0);
    assert.equal(frame.interactionMaterial.selection.held?.unitId,unitId);
  }
  function aim(turn=0) {
    press(5,true);
    pad.axes=[0,0,turn,0];
    step(turn===0?2:60);
    pad.axes=[0,0,0,0];
    press(5,false);
    step(2);
    assert.ok(frame.targeting.interactionAim);
  }
  function launch(){
    press(2,true);step(75);
    assert.equal(frame.interactionMaterial.intent.launchReady,true);
    const expected=frame.targeting.interactionAim.direction;
    press(2,false);step();
    const launch=frame.interactionMaterial.lastLaunch;
    assert.equal(launch.unitId,unitId);
    assert.ok(new THREE.Vector3().fromArray(expected).distanceTo(new THREE.Vector3().fromArray(launch.releaseDirection))<1e-9);
    assert.equal(frame.interactionMaterial.selection.held,null);
    return launch;
  }
  step();
  return { frame, mirror, scene, player, camera, nav, observer, registry, pad, step, press, tap, visit, acquire, aim, launch };
}

test("FC04-I2 mounts and returns through the normal Relationships action", t=>{
  const lab=mounted(t);
  const {frame, mirror, scene}=lab;
  for (const [button,tab] of [[12,"Host"],[13,"Core"],[14,"View"],[15,"Relationships"]]){
    lab.tap(button);
    assert.equal(frame.statusPage.activeTab,tab);
    assert.equal(frame.statusPage.open,true);
    lab.tap(1);
    assert.equal(frame.statusPage.open,false);
  }
  const initial=frame.actRuntime.mountSequence;
  assert.equal(frame.actRuntime.actId,"I");
  assert.deepEqual(frame.actRuntime.developmentSpaces.map(space=>space.actId),["I","II","III","IV","V"]);
  const spaces=frame.actRuntime.developmentSpaces;
  assert.equal(spaces[0].regions.at(-1),"Aperture Fields");
  assert.equal(spaces[1].regions.length,9);
  assert.equal(spaces[1].geography,"sandbox");
  assert.equal(spaces[1].chapterBeats,"embedded");
  assert.deepEqual(spaces[1].progressionLeadIn,spaces[1].regions.slice(-3));
  assert.equal(spaces[2].regions[1],"B-Strand Threshold");
  assert.equal(spaces[2].regions.length,9);
  assert.equal(spaces[3].regions.at(-1),"Final Integration Route");
  assert.equal(spaces[3].regions.length,6);
  assert.ok(spaces.slice(1,4).every(space=>space.status==="registered_geography_pending"));
  assert.equal(spaces[4].status,"authored_development_mount");
  const panel = new StatusPageSystem({appRoot:{},frameState:frame});
  const surfaceStatus = panel.renderHost(frame);
  assert.match(surfaceStatus,/Aperture Fields/);
  assert.match(surfaceStatus,/Inorganic Ocean Strings/);
  assert.match(surfaceStatus,/Octave Lattice/);
  assert.match(surfaceStatus,/available in Relationships/);
  assert.doesNotMatch(surfaceStatus,/active development mount/);
  assert.equal(mirror.active,false);
  lab.visit();
  assert.equal(frame.actRuntime.actId,"V");
  assert.equal(frame.actRuntime.cellId,MIRROR_CELL);
  assert.match(panel.renderHost(frame),/active development mount/);
  assert.deepEqual(lab.player.position.toArray(),MIRROR_ORIGIN);
  assert.ok(frame.actRuntime.mountSequence>initial);
  assert.ok(frame.firstSliceRuntimeMount.activeSystemIds.includes("mirrorMaterialSystem"));
  assert.ok(!frame.firstSliceRuntimeMount.activeSystemIds.includes("siltPressureRouteSystem"));
  assert.equal(frame.fc04VisualDevelopment.activeAct,"V");
  assert.equal(scene.getObjectByName("fc04_act_v_monochrome_primitive_development")?.visible,true);
  lab.acquire();
  const mirrorTime=mirror.elapsed;
  lab.visit();
  assert.equal(frame.actRuntime.actId,"I");
  assert.equal(frame.activeCellId,SURFACE_CELL);
  assert.deepEqual(lab.player.position.toArray(),[0,0,0]);
  assert.equal(frame.interactionMaterial,null);
  assert.equal(mirror.materialIdentity.get(unitId).owner,"environment");
  assert.equal(frame.targeting.interactionAim,undefined);
  assert.equal(scene.getObjectByName("fc04_act_v_monochrome_primitive_development")?.visible,false);
  lab.step(5);
  assert.ok(Math.abs(mirror.elapsed - mirrorTime - 3 * dt) < 1e-10); // The open menu keeps local time live until exit.
  lab.visit();
  assert.equal(frame.interactionMaterial.inventory.totalQuantity,2);
  assert.equal(frame.interactionMaterial.inventory.units[0].generation,0);
  assert.equal(frame.interactionMaterial.selection.held,null);
  assert.equal(frame.interactionMaterial.step.mountSequence,frame.actRuntime.mountSequence);
});

test("FC04-I2 shares grip, pull, push, aim, physical contact and conservation", t=>{
  const lab=mounted(t);
  const {frame,mirror}=lab;
  assert.equal(mirror.updateSiltGrip,SiltPressureRouteSystem.prototype.updateSiltGrip);
  assert.equal(mirror.launchHeldGrain,SiltPressureRouteSystem.prototype.launchHeldGrain);
  assert.equal(mirror.advanceSiltTrajectories,SiltPressureRouteSystem.prototype.advanceSiltTrajectories);
  lab.visit();lab.acquire();
  const radius=()=>mirror.siltGripLocalOffset.length();
  const before=radius();
  lab.press(7,true);lab.step(10);lab.press(7,false);lab.step();
  assert.ok(radius()<before);
  const pulled=radius();
  lab.tap(2);
  assert.ok(radius()>pulled);
  lab.aim();
  const launch=lab.launch();
  lab.step(45);
  const contact=frame.interactionMaterial.receipts.contacts.find(c=>c.releaseSequence===launch.releaseSequence);
  assert.equal(contact?.receiverId,"mirror-receiving-surface",JSON.stringify({launch, contacts:frame.interactionMaterial.receipts.contacts}));
  assert.ok(contact.specificKineticLossLw2PerSecond2>0);
  assert.equal(frame.interactionMaterial.inventory.totalQuantity,2);
  assert.equal(frame.siltPressureRoute,undefined);
  assert.equal(frame.hostConnections,undefined);
  assert.equal(lab.observer.exportSession().events.filter(e=>e.type==="mirror.material.interaction"
    &&e.developer.interaction.launch?.releaseSequence===launch.releaseSequence).length,1);
  lab.step(105);lab.acquire();
  assert.equal(frame.interactionMaterial.selection.held.generation,launch.generation);
  t.diagnostic(JSON.stringify({release:launch,contact,quantity:mirror.materialIdentity.totalMass()}));
});

test("FC04-I2 deliberate off-axis launch misses the authored receiver and the same unit is recoverable",t=>{
  const lab=mounted(t);
  lab.visit();lab.acquire();lab.aim(0.98);
  const cameraBefore=lab.camera.quaternion.clone();
  const launch=lab.launch();
  assert.ok(Math.abs(launch.releaseDirection[0])>0.7);
  assert.ok(lab.camera.quaternion.angleTo(cameraBefore)<1e-9);
  lab.step(160);
  assert.ok(!lab.frame.interactionMaterial.receipts.contacts.some(c=>c.releaseSequence===launch.releaseSequence));
  assert.ok(lab.frame.interactionMaterial.receipts.free.some(m=>m.releaseSequence===launch.releaseSequence));
  lab.acquire();
  assert.equal(lab.frame.interactionMaterial.selection.held.generation,launch.generation);
  assert.equal(lab.frame.interactionMaterial.inventory.totalQuantity,2);
});

test("FC04-I2 preserves mounted camera-directed movement and View framing request in Mirror",t=>{
  const lab=mounted(t,{withMovement:true});
  lab.visit();
  const before=lab.player.position.clone();
  lab.camera.position.copy(before).add(new THREE.Vector3(0,-2,5));
  lab.camera.lookAt(before);
  lab.camera.updateMatrixWorld(true);
  lab.pad.axes=[0,0,0.7,-0.35];
  lab.step(5);
  assert.deepEqual([lab.frame.input.moveX,lab.frame.input.moveY,lab.frame.input.moveZ],[0,0,0]);
  assert.ok(lab.frame.input.cameraLookX>0);
  lab.pad.axes=[0,-0.7,0,0];
  lab.step(20);
  assert.ok(lab.player.position.y>before.y);
  assert.ok(lab.player.position.z<before.z);
  lab.pad.axes=[0,0,0,0];
  const old=lab.frame.input.nearWorldToggleSequence;
  const mount=lab.frame.actRuntime.mountSequence;
  lab.tap(14);lab.tap(0);
  assert.equal(lab.frame.statusPage.open,false);
  assert.equal(lab.frame.input.nearWorldToggleSequence,old+1);
  assert.equal(lab.frame.actRuntime.mountSequence,mount);
});

test("FC04-I2 publishes Act I for every authored runtime cell through Aperture",()=>{
  const source=JSON.parse(readFileSync(new URL("../public/data/world/firstSliceRegions_HC006I.json",import.meta.url)));
  const frame={activeHostId:hostId};
  const modes=new ModeController({regionRegistry:new RegionRegistry(source),cameraProfileRegistry:{get:()=>null},
    visualLanguageRegistry:{get:()=>null},frameState:frame,runtimeProfile:profile});
  for(const cell of profile.act1PreviewCellPath){
    frame.activeCellId=cell;
    modes.update(dt,frame);
    assert.equal(frame.actRuntime.actId,"I",cell);
    assert.equal(frame.actRuntime.cellId,cell);
    assert.equal(frame.currentMode.regionId,frame.actRuntime.regionId);
    assert.equal(frame.actRuntime.presentationProfile,"organic");
  }
});
