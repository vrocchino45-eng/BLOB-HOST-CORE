import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { test } from 'node:test';
import { Vector3 } from 'three';
import { GameRuntime } from '../src/core/GameRuntime.js';
import { PlayerMovementController } from '../src/player/PlayerMovementController.js';
import { StatusPageSystem } from '../src/ui/StatusPageSystem.js';
import { deriveFc04InteractionReadout } from '../src/presentation/Fc04InteractionReadout.js';

// This is an authored Silt-entry rig. A Surface-to-Silt browser replay is a separate gate.
const SILT = 'CELL_SILT_PRESSURE_ROUTE_001';
const read = path => JSON.parse(readFileSync(new URL('../public/data/' + path, import.meta.url)));
const membership = read('runtime/act1RuntimeProfile_HC016M.json').regions.silt_burrow_route.systemIds;
const contract = read('routes/act1RouteContracts_HC012A.json');
const cellRecipe = read('world/localCellRecipes.json').find(cell => cell.id === 'CELL_MEMBRANE_NURSERY_001');
const authoredBounds = contract.routes.find(route => route.runtimeCellId === SILT).movementBounds.radii;
const dt = 0.0125;
const travelLimit = 2400;
const travelReach = 0.38;
const gripSetupReach = 1.2;
const up = new Vector3(0, 1, 0);
const clamp = (value, limit) => Math.max(-limit, Math.min(limit, value));

const source = new URL('./testPI02DirectedSiltLaunch.mjs', import.meta.url);
const testBoundary = "\ntest('keyboard and standard gamepad launch and retrieve";
const parts = readFileSync(source, 'utf8').split(testBoundary);
assert.equal(parts.length, 2);
function replaceOnce(text, from, to) {
  assert.equal(text.split(from).length, 2, from);
  return text.replace(from, to);
}
// Reuse the production registration, input rig and route state used by PI02.
let definitions = replaceOnce(parts[0],
  "import { GameRuntime } from '../src/core/GameRuntime.js';",
  "import { GameRuntime } from '../src/core/GameRuntime.js';\n"
  + "import { Act1RouteContractSystem } from '../src/routes/Act1RouteContractSystem.js';");
definitions = replaceOnce(definitions, 'padMode = false, flowExperiment = false',
   'padMode = false, flowExperiment = false, routeMount, universalInteraction = false');
definitions = replaceOnce(definitions, 'new InputSystem({ flowExperiment })',
  'new InputSystem({ flowExperiment, nearWorldExperiment: universalInteraction, universalInteraction })');
definitions = replaceOnce(definitions, 'readSiltFlowCandidate: flowExperiment',
  'readMaterialCandidates: state => route.readInteractionCandidates(state), readSiltFlowCandidate: flowExperiment');
definitions = replaceOnce(definitions, "['siltPressureRouteSystem', 'targetingSystem']",
  "[...routeMount.membership, 'targetingSystem']");
definitions = replaceOnce(definitions, 'siltPressureRouteSystem: route,',
  'act1RouteContractSystem: new Act1RouteContractSystem({ contract: routeMount.contract, playerRoot, frameState: frame }), '
  + 'siltPressureRouteSystem: route,');
definitions = replaceOnce(definitions, 'return { frame, route, targeting, radial, ledger, playerRoot, camera, step,',
  'return { frame, route, targeting, radial, ledger, playerRoot, camera, step, registry,\n'
  + '    nativeAxes(x, y, rx, ry) { pad.axes = [x, y, rx, ry]; },\n'
  + '    button(index, down) { setButton(index, "", down); },\n'
  + '    select(down) { setButton(4, "KeyU", down); },\n'
  + '    aimMode(down) { setButton(5, "KeyH", down); },\n'
  + '    vertical(d) { setButton(12, "ArrowUp", d > 0); setButton(13, "ArrowDown", d < 0); },');
const hook = registerHooks({ load(url, ctx, next) {
  return url === source.href ? { format: 'module', shortCircuit: true,
    source: definitions + '\nexport { makeGame, receipts };' } : next(url, ctx);
} });
let rig;
try { rig = await import(source.href); } finally { hook.deregister(); }

function requireMounted(schedule, members, cell) {
  assert.equal(cell, SILT, 'not the authored Silt cell');
  const owner = schedule.indexOf('act1RouteContractSystem');
  assert.ok(owner >= 0, 'missing Act I route owner');
  assert.ok(members.includes('act1RouteContractSystem'), 'missing Act I active membership');
  assert.ok(members.includes('siltPressureRouteSystem'), 'missing Silt active membership');
  const route = schedule.indexOf('siltPressureRouteSystem');
  assert.ok(route > owner && schedule.indexOf('playerMovement') > route,
    'expected Act I contract → Silt route → movement');
}

test('from-entry replay rejects missing registration, mount membership and wrong owner order', () => {
  const schedule = ['act1RouteContractSystem', 'siltPressureRouteSystem', 'playerMovement'];
  assert.throws(() => requireMounted(schedule.slice(1), membership, SILT), /missing Act I route owner/);
  assert.throws(() => requireMounted(schedule, ['siltPressureRouteSystem'], SILT), /missing Act I active membership/);
  assert.throws(() => requireMounted([schedule[1], schedule[0], schedule[2]], membership, SILT), /expected Act I contract/);
  assert.throws(() => requireMounted(schedule, membership, 'CELL_SIGNAL_CHORUS_NERVE_001'), /not the authored Silt cell/);
});

function driver(game, universalInteraction = false) {
  const { playerRoot, camera } = game;
  const advance = () => game.step(dt);
  function steer(target, travel) {
    const delta = target.clone().sub(playerRoot.position);
    const heading = camera.getWorldDirection(new Vector3());
    const right = heading.clone().cross(up).normalize();
    const direction = delta.clone().normalize();
    const currentYaw = Math.atan2(-heading.x, -heading.z);
    const targetYaw = Math.atan2(-direction.x, -direction.z);
    const yaw = Math.atan2(Math.sin(targetYaw - currentYaw), Math.cos(targetYaw - currentYaw));
    const pitch = Math.asin(clamp(heading.y, 1)) - Math.asin(clamp(direction.y, 1));
    const travelStick = travel ? 0.66 : 0;
    game.nativeAxes(travelStick * direction.dot(right), -travelStick * direction.dot(heading),
      clamp(yaw * 1.9, 0.72), clamp(pitch * 1.7, 0.72));
    const vertical = travel && Math.abs(delta.y) > travelReach / 2
      ? Math.sign(delta.y - direction.dot(heading) * heading.y * delta.length()) : 0;
    if (!universalInteraction) game.vertical(vertical);
  }
  function neutral() {
    game.nativeAxes(0, 0, 0, 0);
    game.vertical(0);
  }
  function approach(id, location, radius, trace) {
    const start = game.frame.frame;
    let closest = Infinity;
    for (let i = 0; i <= travelLimit; i++) {
      const target = location();
      const distance = target.distanceTo(playerRoot.position);
      closest = Math.min(closest, distance);
      if (distance <= radius) {
        trace.push({ id, reached: true, steps: game.frame.frame - start, distance, radius });
        neutral();
        return true;
      }
      if (i === travelLimit) break;
      steer(target, true);
      advance();
    }
    neutral();
    trace.push({ id, reached: false, steps: game.frame.frame - start, distance: closest, radius,
      final: playerRoot.position.toArray() });
    return false;
  }
  return { advance, steer, approach, neutral };
}

test('authored Silt entry consumes route bounds and replays native acquisition, manipulation and retrieval without pose writes',
  t => runEntryReplay(t, false));

test('FC04 standard pad reaches and retrieves native Silt material with independent aim and X release',
  t => runEntryReplay(t, true));

function runEntryReplay(t, universalInteraction) {
  const game = rig.makeGame(t, { padMode: true, flowExperiment: true,
    routeMount: { membership, contract }, universalInteraction });
  const { playerRoot, camera, route, frame, registry } = game;
  const runtime = new GameRuntime({ appRoot: null, buildId: 'fc03-p2-entry-fixture' });
  runtime.frameState = frame;
  runtime.playerCore = playerRoot;
  runtime.camera = camera;
  camera.position.set(0, 2.4, 8.4);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld(true);
  registry.register('playerMovement', new PlayerMovementController({ playerRoot, camera, frameState: frame, localCellRecipe: cellRecipe }));
  registry.register('testNativeCamera', { update(seconds) { runtime.updateCamera(seconds); } });
  requireMounted(registry.updateOrder, frame.firstSliceRuntimeMount.activeSystemIds, frame.activeCellId);

  const tracking = driver(game, universalInteraction);
  const { advance, steer, approach, neutral } = tracking;
  advance();
  const bounds = frame.playerKinematics.movementBoundary;
  assert.equal(bounds.tuningOwner, 'Act1RouteContractSystem');
  assert.deepEqual(Object.values(frame.physicalFeel.movementBounds.radii), authoredBounds);
  assert.equal(route.pressureRead, false);
  assert.equal(route.safeMatterAbsorbed, false);
  assert.equal(route.livingCycle.active, false);
  const initialReceipts = rig.receipts(game);
  const trace = [];
  const ribWorld = () => route.ribGroups[0].getWorldPosition(new Vector3());
  const approachReach = universalInteraction ? 0.60 : travelReach;
  assert.equal(approach('first-rib', ribWorld, approachReach, trace), true, JSON.stringify(trace));

  const tap = button => {
    game[button](true); advance(); game[button](false); advance();
  };
  game.stabilize(true);
  for (let i = 0; i < 110 && !route.pressureRelationshipReady; i++) advance();
  if (route.pressureRelationshipReady) tap('pulse');
  for (let i = 0; i < 110 && route.pressureRead && !route.ribsReleased; i++) advance();
  game.stabilize(false);
  let blocker = route.ribsReleased ? null : 'native-pressure-read-or-brace';
  const toWorld = point => () => route.root.localToWorld(new Vector3(...point));
  for (const point of [[0.95, -0.68, -5.15], [-1.35, -1.02, -7.95], [1.55, -0.62, -10.85]]) {
    if (blocker) break;
    if (!approach('appetite-route-point', toWorld(point), approachReach, trace)) blocker = 'authored-appetite-approach';
  }
  const packetWorld = () => route.safePacket.getWorldPosition(new Vector3());
  if (!blocker && !approach('porous-packet', packetWorld, approachReach, trace)) blocker = 'porous-packet-range';
  if (!blocker) {
    game.absorb(1);
    for (let i = 0; i < 120 && !route.safeMatterAbsorbed; i++) {
      steer(packetWorld(), false);
      advance();
    }
    game.absorb(0);
    neutral();
    advance();
    if (!route.safeMatterAbsorbed) blocker = 'native-appetite-absorb';
  }
  let acquired = null;
  let manipulation = null;
  if (!blocker) {
    const grainIndex = route.livingCycle.units.findIndex(unit => unit.id === 'silt-grain-01');
    const unit = route.livingCycle.units[grainIndex];
    for (let i = 0; i < 3200 && unit.phase !== 'settled'; i++) advance();
    if (unit.phase !== 'settled') blocker = 'native-target-grain-did-not-settle';
    const grainWorld = () => route.livingMatterMeshes[grainIndex].body.getWorldPosition(new Vector3());
    const interaction = () => frame.siltPressureRoute.materialInteraction;
    function acquire() {
      game.stabilize(true);
      for (let i = 0; i < 64 && !route.siltGrip.heldId; i++) {
        steer(grainWorld(), false);
        advance();
        if (universalInteraction) {
          if (frame.targeting.interactionSelection?.candidateId === unit.id) tap('select');
          if (frame.targeting.interactionSelection?.selectedId === unit.id) tap('interact');
        } else if (frame.siltMaterialAim.candidateId === unit.id) tap('interact');
      }
      neutral();
      return interaction().selection.held;
    }

    if (!blocker && !approach('grip-approach', grainWorld, gripSetupReach, trace)) blocker = 'native-grain-approach';
    if (!blocker) {
      acquired = acquire();
      if (!acquired) blocker = 'native-stabilized-grip';
    }
    if (acquired) {
      assert.deepEqual([acquired.unitId, acquired.generation, acquired.custody], [unit.id, unit.generation, 'grip']);
      assert.deepEqual(rig.receipts(game), initialReceipts);
      const beforeCarry = playerRoot.position.clone();
      game.nativeAxes(0.60, 0, 0, 0);
      for (let i = 0; i < 12; i++) advance();
      neutral();
      const carryDistance = beforeCarry.distanceTo(playerRoot.position);
      const radius = () => frame.siltPressureRoute.heldMaterialMotion.radius;
      const beforePull = radius();
      game.absorb(1);
      for (let i = 0; i < 12; i++) advance();
      game.absorb(0);
      advance();
      const pulled = radius();
      tap('pulse');
      const pushed = radius();

      const held = new Vector3().fromArray(route.siltGrip.position);
      const native = route.copyNativeGrainPosition(unit, grainIndex, new Vector3());
      const away = route.root.localToWorld(held).sub(route.root.localToWorld(native)).normalize();
      for (let i = 0; i < 64; i++) {
        steer(playerRoot.position.clone().add(away), false);
        if (!universalInteraction) game.pulse(true);
        advance();
      }
      if (universalInteraction) {
        neutral();
        for (let i = 0; i < 16; i++) advance();
        const cameraBeforeAim = camera.getWorldDirection(new Vector3());
        game.aimMode(true);
        game.nativeAxes(0, 0, 0.55, -0.25);
        for (let i = 0; i < 9; i++) advance();
        neutral();
        advance();
        const latched = frame.targeting.interactionAim.direction;
        assert.ok(camera.getWorldDirection(new Vector3()).distanceTo(cameraBeforeAim) < 0.008);
        assert.ok(new Vector3().fromArray(latched).distanceTo(cameraBeforeAim) > 0.07);
        game.aimMode(false);
        advance();
        assert.deepEqual(frame.targeting.interactionAim.direction, latched);
        const display = deriveFc04InteractionReadout(frame);
        assert.deepEqual(display.aim.direction, latched);
        const heldPose = route.root.localToWorld(new Vector3().fromArray(route.siltGrip.position));
        assert.ok(new Vector3().fromArray(display.aim.origin).distanceTo(heldPose) < 1e-9);
        assert.deepEqual(interaction().selection.held, acquired);
        const pulseSequence = frame.input.pulseSequence;
        tap('pulse');
        assert.equal(frame.input.pulseSequence, pulseSequence, 'short aimed X did not fall through to Pulse');
        assert.equal(interaction().selection.held.unitId, unit.id);
        assert.equal(route.siltGrip.heldId, unit.id, 'undercharge did not drop or launch');
        game.pulse(true);
        for (let i = 0; i < 64; i++) advance();
        assert.equal(frame.input.pulseHeld, false, 'aim charge has no ordinary Pulse hold');
        assert.equal(frame.input.pulseSequence, pulseSequence);
      }
      const intent = interaction().intent;
      if (!universalInteraction && intent.launchReady) tap('interact');
      game.pulse(false);
      neutral();
      const samples = [];
      for (let i = 0; i < 12; i++) {
        advance();
        const sample = interaction().freeMotion.find(motion => motion.unitId === unit.id);
        if (sample) {
          samples.push(sample);
          if (universalInteraction) {
            const readout = deriveFc04InteractionReadout(frame);
            assert.equal(readout.actualMotion, 'free', JSON.stringify({
              readout, sample, step: interaction().step, elapsed: interaction().siltElapsedSeconds,
              launch: interaction().receipts.decisions.findLast(decision => decision.launch)
            }));
            assert.equal(readout.launchedUnitId, unit.id);
            assert.ok(['resisted', 'released-no-contact-yet', 'contact'].includes(readout.outcome));
          }
        }
      }
      const releaseRecord = frame.siltPressureRoute.materialIdentity.records.find(record => record.id === unit.id);
      const released = { unitId: releaseRecord.id, generation: unit.generation, custody: releaseRecord.owner };
      const opposed = samples.find(sample => new Vector3().fromArray(sample.environmentalVelocityDelta)
        .dot(new Vector3().fromArray(sample.startVelocity)) < 0);
      manipulation = {
        carryDistance,
        radiusBeforePull: beforePull, radiusAfterPull: pulled, radiusAfterPulse: pushed,
        launchReady: intent.launchReady, launchRejection: interaction().intent.launchRejection,
        released, freeSamples: samples.length, nativeOppositionDelta: opposed?.environmentalVelocityDelta ?? null,
        retrieved: null
      };
      if (intent.launchReady && released.custody === 'environment' && samples.length
          && approach('released-grain-retrieval', grainWorld, gripSetupReach, trace)) {
        manipulation.retrieved = acquire();
      } else blocker = 'native-directed-release';
      if (universalInteraction && manipulation.retrieved) {
        const commitment = frame.siltPressureRoute.materialLaunch.lastCommitment;
        assert.equal(commitment.unitId, acquired.unitId);
        assert.ok(samples.every(sample => sample.releaseSequence === commitment.releaseSequence));
        manipulation.releaseSequence = commitment.releaseSequence;
        assert.equal(commitment.actualRecipientId, null, 'free-space launch makes no impact assertion');
        assert.equal(frame.siltPressureRoute.materialInteraction.receipts.decisions.filter(decision =>
          decision.launch?.chargeSequence === commitment.chargeSequence).length, 1);
        game.aimMode(true);
        advance();
        game.pulse(true);
        for (let i = 0; i < 64; i++) advance();
        game.button(1, true);
        advance();
        game.button(1, false);
        game.pulse(false);
        advance();
        assert.equal(frame.input.pulsePressed, false);
        assert.equal(frame.targeting.interactionAim, undefined, 'held shoulder cannot undo B cancellation');
        assert.equal(frame.siltPressureRoute.materialLaunch.lastCommitment.chargeSequence, commitment.chargeSequence);
        assert.equal(route.siltGrip.heldId, acquired.unitId);
        manipulation.rejectedWhileAiming = ['undercharge', 'cancel_with_shoulder_and_x_held'];
        manipulation.acceptedReleaseDirection = commitment.releaseDirection;
        manipulation.acceptedReleaseVelocity = commitment.releaseVelocity;
        manipulation.advertisedImpactRecipient = commitment.actualRecipientId;
        game.aimMode(false);
        advance();
      }
      if (!blocker && !manipulation.retrieved) blocker = 'native-retrieval';
    }
  }
  assert.equal(route.materialIdentity.totalMass(), 8);
  const finalReceipts = rig.receipts(game);
  const additions = finalReceipts.records.slice(initialReceipts.records.length);
  const result = { scope: 'authored-entry native mount, without Surface traversal',
    stepSeconds: dt, elapsedSteps: frame.frame, trace, bounds: authoredBounds,
    mount: frame.firstSliceRuntimeMount, registeredOrder: registry.updateOrder,
    pressureRead: route.pressureRead, ribsReleased: route.ribsReleased,
    materialAvailable: route.livingCycle.active, acquired, manipulation, blocker, totalQuantity: 8,
    hostReceipts: { initial: initialReceipts, final: finalReceipts } };
  if (process.env.BLOB_FC03P2_ENTRY_RESULT) {
    writeFileSync(process.env.BLOB_FC03P2_ENTRY_RESULT, JSON.stringify(result, null, 2) + '\n');
  }
  t.diagnostic(JSON.stringify(result));
  assert.equal(blocker, null, JSON.stringify(result));
  assert.equal(acquired.unitId, 'silt-grain-01');
  assert.equal(acquired.generation, 0);
  assert.ok(manipulation.carryDistance > 0.01);
  assert.ok(manipulation.radiusAfterPull < manipulation.radiusBeforePull);
  assert.ok(manipulation.radiusAfterPulse > manipulation.radiusAfterPull);
  assert.ok(manipulation.freeSamples > 0);
  assert.ok(manipulation.nativeOppositionDelta);
  assert.equal(manipulation.released.generation, acquired.generation);
  assert.deepEqual(
    [manipulation.retrieved.unitId, manipulation.retrieved.generation, manipulation.retrieved.quantity, manipulation.retrieved.custody],
    [acquired.unitId, acquired.generation, acquired.quantity, 'grip']
  );
  // The baseline LS1E1 ledger observes a real release without settling a Host effect.
  assert.deepEqual(finalReceipts.records.slice(0, initialReceipts.records.length), initialReceipts.records);
  assert.equal(finalReceipts.acceptedTotal, initialReceipts.acceptedTotal + 1);
  assert.equal(finalReceipts.duplicateTotal, initialReceipts.duplicateTotal);
  assert.equal(finalReceipts.rejectedTotal, initialReceipts.rejectedTotal);
  assert.equal(additions.length, 1);
  const [receipt] = additions;
  assert.deepEqual(
    [receipt.kind, receipt.subjectId, receipt.effectType, receipt.sourceSystem, receipt.targetCellId,
      receipt.materialTransfer, receipt.routeCredit, receipt.worldConsequence],
    ['silt_material_disturbance_observed', acquired.unitId, 'observed_only', 'SiltPressureRouteSystem', null,
      false, false, false]
  );
}

test('FC04 standard pad uses camera pitch for flight and reserves D-pad without sending world verbs', t => {
  const game = rig.makeGame(t, { padMode: true, routeMount: { membership, contract }, universalInteraction: true });
  const { frame, playerRoot, camera, registry } = game;
  const surface = 'CELL_MEMBRANE_NURSERY_001';
  frame.activeCellId = surface;
  frame.firstSliceRuntimeMount = { activeRuntimeCellId: surface, mountSequence: 2, activeSystemIds: [] };
  const status = new StatusPageSystem({ appRoot: {}, frameState: frame });
  status.init = () => status.publish(frame);
  registry.register('statusPage', status);
  const movement = new PlayerMovementController({ playerRoot, camera, frameState: frame, localCellRecipe: cellRecipe });
  camera.position.set(0, 0, 0);
  camera.lookAt(0, 2, -2);
  camera.updateMatrixWorld(true);
  game.nativeAxes(0, -0.8, 0, 0);
  game.step();
  movement.buildCameraRelativeIntent(frame.input, 1);
  const forward = movement.intent.clone();
  assert.ok(forward.y > 0 && forward.z < 0);
  game.nativeAxes(0, 0.8, 0, 0);
  game.step();
  movement.buildCameraRelativeIntent(frame.input, 1);
  assert.ok(movement.intent.clone().add(forward).length() < 1e-9);
  game.nativeAxes(0, 0, 0.8, -0.6);
  game.step();
  movement.buildCameraRelativeIntent(frame.input, 1);
  assert.equal(movement.intent.lengthSq(), 0);
  assert.ok(frame.input.cameraLookX > 0);
  game.nativeAxes(0, 0, 0, 0);
  game.button(4, true);
  game.step();
  assert.equal(frame.input.moveY, 0);
  game.button(4, false);
  game.button(5, true);
  game.step();
  assert.equal(frame.input.moveY, 0);
  game.button(5, false);
  game.button(12, true);
  game.pulse(true);
  game.interact(true);
  game.step();
  assert.equal(frame.input.interactionControl.menuEntry, 'host');
  assert.equal(frame.input.statusPageTogglePressed, true);
  assert.equal(frame.input.moveY, 0);
  assert.equal(frame.input.pulseHeld, false);
  assert.equal(frame.input.interactPressed, false);
  assert.equal(frame.statusPage.open, true);
  assert.equal(frame.statusPage.activeTab, 'Host');
  game.button(12, false);
  game.button(15, true);
  game.step();
  assert.equal(frame.statusPage.activeTab, 'Relationships');
  game.button(15, false);
  game.button(1, true);
  game.step();
  assert.equal(frame.input.statusPageTogglePressed, true);
  assert.equal(frame.input.cancelPressed, false);
  assert.equal(frame.statusPage.open, false);
  game.button(1, false);
  game.interact(false);
  game.pulse(false);
  game.step();
  assert.equal(frame.input.pulsePressed, false, 'menu-held X release was discarded');
  assert.equal(frame.input.interactPressed, false);
  game.step();
  game.button(14, true);
  game.step();
  assert.equal(frame.input.interactionControl.menuEntry, 'view');
  assert.equal(frame.statusPage.open, true);
  assert.equal(frame.statusPage.activeTab, 'View');
  game.button(14, false);
  const oldSequence = frame.input.nearWorldToggleSequence;
  game.interact(true);
  game.step();
  assert.equal(frame.input.nearWorldToggleSequence, oldSequence + 1);
  assert.equal(frame.statusPage.open, false);
  assert.equal(frame.input.interactPressed, false);
});
