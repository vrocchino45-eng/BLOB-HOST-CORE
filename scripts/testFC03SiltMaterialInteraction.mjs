import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { test } from 'node:test';
import { Vector3 } from 'three';
import { SessionTelemetrySystem } from '../src/core/SessionTelemetrySystem.js';
import { PlayerMovementController } from '../src/player/PlayerMovementController.js';
import { Act1RouteContractSystem } from '../src/routes/Act1RouteContractSystem.js';
import { PlaytestHudSystem } from '../src/ui/PlaytestHudSystem.js';

const fixture = new URL('./testPI02DirectedSiltLaunch.mjs', import.meta.url);
const [definition] = readFileSync(fixture, 'utf8').split("\ntest('keyboard and standard gamepad launch and retrieve");
const fixtureSource = definition.replace(
  'return { frame, route, targeting, radial, ledger, playerRoot, camera, step,',
  'return { frame, route, targeting, radial, ledger, playerRoot, camera, step, registry,\n'
  + '    stick(x, y) { pad.axes[0] = x; pad.axes[1] = y; },');
assert.notEqual(fixtureSource, definition);
const hook = registerHooks({ load(url, context, next) {
  if (url !== fixture.href) return next(url, context);
  return { format: 'module', shortCircuit: true, source: fixtureSource
    + '\nexport { makeGame, prepare, acquire, tap, charge, commit, releasePulse, receipts };' };
} });
let rig;
try { rig = await import(fixture.href); } finally { hook.deregister(); }

const readData = path => JSON.parse(readFileSync(new URL('../public/data/' + path, import.meta.url)));
const coreRecipe = readData('world/localCellRecipes.json').find(r => r.id === 'CELL_MEMBRANE_NURSERY_001');
const routeContract = readData('routes/act1RouteContracts_HC010G.json');
const vector = values => new Vector3().fromArray(values);
const observation = game => game.frame.siltPressureRoute.materialInteraction;
function assertInventory(game) {
  const { inventory } = observation(game);
  const ledger = game.frame.siltPressureRoute.materialIdentity;
  assert.equal(inventory.totalQuantity, ledger.totalMass);
  assert.equal(inventory.totalQuantity, 8);
  assert.equal(inventory.units.length, ledger.count);
  assert.equal(new Set(inventory.units.map(row => row.unitId)).size, ledger.count);
  for (const row of inventory.units) {
    const owner = ledger.records.find(record => record.id === row.unitId);
    assert.ok(owner);
    assert.equal(row.custody, owner.owner);
    assert.equal(row.quantity, owner.mass);
    assert.equal(row.historySequence, owner.historySequence);
  }
  return inventory;
}
const userEvents = session => session.events.filter(e => e.type === 'silt.material.interaction')
  .map(e => e.developer.interaction);

function mountMovement(game) {
  const { registry, playerRoot, camera, frame } = game;
  const route = new Act1RouteContractSystem({ contract: routeContract, playerRoot, frameState: frame });
  registry.register('act1RouteContractSystem', route);
  registry.register('playerMovement', new PlayerMovementController({
    playerRoot, camera, frameState: frame, localCellRecipe: coreRecipe
  }));
  const order = registry.updateOrder;
  const at = order.indexOf('siltPressureRouteSystem');
  assert.ok(at > 0);
  order.splice(at, 0, ...order.splice(-2));
}

test('standard pad carries and launches the same grain against native environmental motion, then retrieves it', t => {
  const { game, unit } = rig.prepare(t, { padMode: true, flowExperiment: true });
  const tracker = new SessionTelemetrySystem({ frameState: game.frame });
  const { route, frame } = game;
  const measure = () => {
    tracker.observeSiltMaterialInteraction(frame);
    return observation(game);
  };

  // Staged route preparation is reused. Flight starts with the actual living grain
  // and current pose, then uses normal analog movement, trigger and button input.
  game.step();
  const stationary = measure();
  assert.equal(stationary.schema, 'blob.silt.material-interaction.v1');
  assert.equal(stationary.selection.held.unitId, unit.id);
  assert.equal(stationary.selection.held.quantity, 1);
  const heldInventory = assertInventory(game);
  assert.equal(heldInventory.active, true);
  const heldStock = heldInventory.units.find(row => row.unitId === unit.id);
  assert.equal(heldStock.held, true);
  assert.equal(heldStock.seated, false);
  assert.equal(heldStock.generation, unit.generation);
  assert.ok(stationary.heldMotion.netDistance < 1e-8);

  mountMovement(game);
  const start = game.playerRoot.position.clone();
  game.stick(0.60, 0);
  for (let i = 0; i < 12; i++) game.step();
  game.stick(0, 0);
  const moving = measure();
  const carryLw = game.playerRoot.position.distanceTo(start);
  assert.ok(carryLw > 0.01);
  assert.equal(moving.selection.held.unitId, unit.id);
  assert.ok(moving.heldMotion.netDistance > 0);
  assert.equal(route.materialIdentity.totalMass(), 8);

  // Pull before a quick Pulse so both native held-direction components are witnessed.
  game.absorb(1);
  const originalRadius = frame.siltPressureRoute.heldMaterialMotion.radius;
  for (let i = 0; i < 12; i++) game.step();
  assert.equal(route.siltAbsorbGlyph.visible, true);
  assert.equal(route.siltPulseGlyph.visible, false);
  game.absorb(0);
  game.step();
  assert.ok(frame.siltPressureRoute.heldMaterialMotion.radius < originalRadius);
  rig.tap(game, 'pulse');
  measure();
  assert.equal(route.siltPulseGlyph.visible, true);
  assert.equal(route.siltAbsorbGlyph.visible, false);

  const index = route.livingCycle.units.indexOf(unit);
  const native = route.copyNativeGrainPosition(unit, index, new Vector3());
  const away = vector(route.siltGrip.position).sub(native).normalize();
  assert.ok(away.lengthSq() > 0.99);
  rig.charge(game, away);
  const charged = measure();
  assert.ok(charged.intent.charge01 > 0);
  assert.ok(vector(charged.intent.direction).dot(away) > 0.99);
  assert.equal(charged.intent.launchReady, true);
  const launch = rig.commit(game);
  assert.equal(launch.unitId, unit.id);
  rig.releasePulse(game);

  const samples = [];
  for (let i = 0; i < 12; i++) {
    game.step();
    const state = measure();
    const motion = state.freeMotion.find(sample => sample.unitId === unit.id);
    if (motion) samples.push(motion);
  }
  const opposing = samples.find(sample => vector(sample.environmentalVelocityDelta).dot(vector(sample.startVelocity)) < 0);
  assert.ok(opposing, JSON.stringify(samples));
  for (const sample of samples) {
    assert.ok(vector(sample.netDisplacement).distanceTo(vector(sample.endPosition).sub(vector(sample.startPosition))) < 1e-10);
    assert.equal(sample.generation, launch.generation);
  }
  assert.equal(route.materialIdentity.get(unit.id).owner, 'environment');
  const freeStock = assertInventory(game).units.find(row => row.unitId === unit.id);
  assert.equal(freeStock.held, false);
  assert.equal(freeStock.generation, heldStock.generation);
  assert.equal(heldStock.custody, 'grip');
  assert.ok(freeStock.historySequence > heldStock.historySequence);

  const afterRelease = rig.receipts(game);
  rig.acquire(game, unit);
  measure();
  tracker.observeSiltMaterialInteraction(frame);
  const exported = tracker.exportSession();
  assert.equal(exported.developerTruth.siltMaterialInteraction.selection.held.unitId, unit.id);
  assert.deepEqual(exported.developerTruth.siltMaterialInteraction.inventory, assertInventory(game));
  const events = userEvents(exported);
  assert.equal(events.filter(event => event.launch?.chargeSequence === launch.chargeSequence).length, 1);
  assert.ok(events.some(event => event.kind === 'acquisition' && event.outcome === 'accepted' && event.unitId === unit.id));
  assert.ok(events.some(event => event.kind === 'held-motion' && event.absorb.appliedInward > 0));
  const opposingEvents = events.filter(event => event.kind === 'free-motion'
    && event.unitId === unit.id && event.outcome === 'native-opposition');
  assert.equal(opposingEvents.length, 1);
  assert.equal(opposingEvents[0].releaseSequence, opposing.releaseSequence);
  assert.equal(route.materialIdentity.totalMass(), 8);
  assert.deepEqual(rig.receipts(game), afterRelease);
  console.log(JSON.stringify({ stationary: stationary.heldMotion.netDistance,
    carryLw, unit: unit.id, launchFrame: launch.frame,
    opposingDelta: opposing.environmentalVelocityDelta, mass: route.materialIdentity.totalMass() }));
});

test('ordinary pad acquisition is rejected without live material and survives telemetry catch-up once', t => {
  const game = rig.makeGame(t, { padMode: true });
  const owner = new SessionTelemetrySystem({ frameState: game.frame });
  game.stabilize(true);
  rig.tap(game, 'interact');
  game.steps(6);
  owner.observeSiltMaterialInteraction(game.frame);
  owner.observeSiltMaterialInteraction(game.frame);
  const rejected = userEvents(owner.exportSession()).filter(e => e.kind === 'acquisition');
  assert.equal(rejected.length, 1);
  assert.equal(rejected[0].reason, 'material-inactive');
  assert.equal(rejected[0].outcome, 'rejected');
  assert.equal(observation(game).selection.held, null);
  assert.equal(assertInventory(game).active, false);
  game.mount('CELL_SIGNAL_CHORUS_NERVE_001');
  game.step();
  owner.observeSiltMaterialInteraction(game.frame);
  assert.equal(observation(game).step, null);
  assert.equal(observation(game).inventory, null);
  game.mount('CELL_SILT_PRESSURE_ROUTE_001');
  game.step();
  owner.observeSiltMaterialInteraction(game.frame);
  assert.equal(observation(game).selection.acquisition.attempted, false);
  assert.equal(userEvents(owner.exportSession()).filter(e => e.kind === 'acquisition').length, 1);
});
test('existing Garden pressure, seat and extraction publish the same persistent grain', t => {
  const { game, unit } = rig.prepare(t, { padMode: true });
  const { route, frame } = game;
  const telemetry = new SessionTelemetrySystem({ frameState: frame });
  const before = rig.receipts(game);
  const patchPosition = vector(route.siltContact.position);
  game.playerRoot.position.copy(route.root.localToWorld(patchPosition.clone().sub(route.siltGripLocalOffset)));
  game.steps(4);
  assert.equal(observation(game).contact.braced, true);
  for (let i = 0; i < 16 && !observation(game).contact.imprinted; i++) rig.tap(game, 'pulse');
  assert.equal(observation(game).contact.imprinted, true);
  rig.tap(game, 'interact');
  assert.equal(observation(game).placement.unitId, unit.id);
  assert.equal(observation(game).selection.held, null);
  const seatedStock = assertInventory(game).units.find(row => row.unitId === unit.id);
  assert.equal(seatedStock.custody, 'environment');
  assert.equal(seatedStock.seated, true);
  assert.equal(seatedStock.seatId, observation(game).placement.siteId);
  assert.equal(seatedStock.held, false);
  rig.acquire(game, unit);
  assert.equal(observation(game).placement.unitId, null);
  assert.equal(observation(game).selection.held.unitId, unit.id);
  const extractedStock = assertInventory(game).units.find(row => row.unitId === unit.id);
  assert.equal(extractedStock.held, true);
  assert.equal(extractedStock.seated, false);
  assert.equal(extractedStock.seatId, null);
  assert.equal(extractedStock.generation, seatedStock.generation);
  telemetry.observeSiltMaterialInteraction(frame);
  const events = userEvents(telemetry.exportSession());
  assert.equal(events.filter(e => e.kind === 'silt-seat' && e.unitId === unit.id).length, 2);
  assert.ok(events.some(e => e.kind === 'silt-contact'));
  assert.ok(events.some(e => e.kind === 'absorb-route'));
  assert.equal(route.materialIdentity.totalMass(), 8);
  assert.deepEqual(rig.receipts(game), before);
});

for (const padMode of [true, false]) {
  test(`launch feedback follows the mounted ${padMode ? 'controller' : 'keyboard'} read model`, t => {
    const { game, unit } = rig.prepare(t, { padMode });
    const hud = new PlaytestHudSystem({ recipeDataSystem: { data: {} }, frameState: game.frame });
    const marker = game.route.siltLaunchDirectionMarker;
    game.aim(new Vector3(-0.61, 0.20, -0.77).normalize());
    game.pulse(true);
    game.steps(2);
    assert.match(hud.actionFromState(game.frame), /charging Pulse/);
    assert.equal(marker.visible, false);
    game.steps(46);
    assert.equal(observation(game).intent.launchReady, true);
    assert.match(hud.actionFromState(game.frame), /ready.*press A\/E to launch/);
    assert.equal(marker.visible, true);
    const line = marker.geometry.getAttribute('position');
    const direction = new Vector3(line.getX(1) - line.getX(0), line.getY(1) - line.getY(0),
      line.getZ(1) - line.getZ(0)).normalize();
    assert.ok(direction.dot(vector(observation(game).intent.direction)) > 0.99999);
    const update = game.targeting.update;
    game.targeting.update = function (dt, frame) {
      update.call(this, dt, frame);
      delete frame.targeting.siltLaunchAim;
    };
    game.step();
    assert.equal(marker.visible, false);
    assert.match(hud.actionFromState(game.frame), /stale_aim.*adjust your aim/);
    game.interact(true);
    game.step();
    const telemetry = new SessionTelemetrySystem({ frameState: game.frame });
    telemetry.observeSiltMaterialInteraction(game.frame);
    telemetry.observeSiltMaterialInteraction(game.frame);
    const events = userEvents(telemetry.exportSession());
    assert.equal(events.filter(event => event.kind === 'launch-rejected' && event.reason === 'stale_aim').length, 1);
    assert.equal(events.filter(event => event.launch).length, 0);
    assert.equal(observation(game).selection.held.unitId, unit.id);
    game.interact(false);
    game.targeting.update = update;
    game.pulse(false);
    game.step();
    assert.equal(marker.visible, false);
  });
}

test('one material observer discloses a bounded decision gap without replaying it', () => {
  const frame = { frame: 1, activeCellId: 'CELL_SILT_PRESSURE_ROUTE_001', siltPressureRoute: {
    materialInteraction: { receipts: { decisions: [{ sequence: 7, kind: 'other' }],
      contacts: [], pairs: [], attempts: [], held: [], free: [] } }
  } };
  const telemetry = new SessionTelemetrySystem({ frameState: frame });
  telemetry.observeSiltMaterialInteraction(frame);
  telemetry.observeSiltMaterialInteraction(frame);
  const events = userEvents(telemetry.exportSession());
  const gaps = events.filter(event => event.kind === 'trace-gap');
  assert.equal(gaps.length, 1);
  assert.equal(gaps[0].stream, 'decisions');
  assert.equal(gaps[0].afterSequence, 0);
  assert.equal(gaps[0].firstAvailableSequence, 7);
});