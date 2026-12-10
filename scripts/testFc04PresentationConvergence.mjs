import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import * as THREE from "three";
import {
  deriveFc04InteractionReadout, resolveFc04Act, FC04TabFromDpad
} from "../src/presentation/Fc04InteractionReadout.js";
import { Fc04VisualDevelopmentSystem } from "../src/presentation/Fc04VisualDevelopmentSystem.js";
import { TABS } from "../src/ui/StatusPageSystem.js";

const cellId = "CELL_SILT_PRESSURE_ROUTE_001";
const step = { hostId: "test-host", cellId, mountSequence: 4, frame: 105, substep: 0 };
const held = { unitId: "grain-1", generation: 2, custody: "grip" };

function mounted() {
  return {
    activeHostId: step.hostId, activeCellId: cellId, frame: step.frame, runtimeSimulationSubstepIndex: step.substep,
    firstSliceRuntimeMount: { activeRuntimeCellId: cellId, mountSequence: step.mountSequence },
    input: { interactionControl: { world: true } },
    targeting: {
      interactionSelection: { step, selectedId: "target-1", available: true },
      interactionAim: { ...step, ...held, space: "world", direction: [0, 0.6, 0.8] }
    },
    interactionMaterial: {
      step, active: true, siltElapsedSeconds: 2.4,
      selection: { held, aimOrigin: { space: "world", position: [12, 3, 4] } },
      intent: { chargeProgress01: 0.625, launchReady: true, launchAttempted: true },
      heldMotion: { netDistance: 0.35 }, freeMotion: [],
      contact: { heldId: held.unitId, inContact: true, braced: true, imprinted: true }, inventory: { totalQuantity: 8 },
      receipts: { decisions: [], contacts: [], attempts: [] }
    }
  };
}

test("FC04 projects current selection, custody and authorized charge as separate states", () => {
  const frame = mounted();
  const before = JSON.stringify(frame);
  const readout = deriveFc04InteractionReadout(frame);
  assert.equal(readout.schema, "blob.fc04.interaction-readout.v1");
  assert.equal(readout.act, "I");
  assert.equal(readout.custody, "held");
  assert.equal(readout.heldUnitId, "grain-1");
  assert.equal(readout.selection, "target-1");
  assert.equal(readout.chargeProgress01, 0.625);
  assert.equal(readout.launchReady, true);
  assert.equal(readout.launchedUnitId, null);
  assert.equal(readout.actualMotion, "moving");
  assert.equal(readout.outcome, "braced");
  assert.equal(readout.authority, "read-only");
  assert.equal(JSON.stringify(frame), before);
});

test("FC04 suppresses stale mount, step, generation and malformed aim", () => {
  const frame = mounted();
  for (const difference of [{generation: 9}, {mountSequence: 2}, {frame: 104},
    {substep: 1}, {cellId: "other"}, {hostId: "other"}, {direction: [0, 0, 2]}, {space: "route-local"}]) {
    const candidate = structuredClone(frame);
    Object.assign(candidate.targeting.interactionAim, difference);
    assert.equal(deriveFc04InteractionReadout(candidate).aim, null);
    assert.equal(deriveFc04InteractionReadout(candidate).launchReady, false);
  }
  frame.firstSliceRuntimeMount.mountSequence++;
  const transfer = deriveFc04InteractionReadout(frame);
  assert.equal(transfer.selection, null);
  assert.equal(transfer.heldUnitId, null);
  assert.equal(transfer.outcome, "none");
  assert.equal(deriveFc04InteractionReadout({siltPressureRoute: {materialInteraction: mounted().interactionMaterial}}).selection, null);
});

test("FC04 renders the witnessed world vector from the translated grain and hides it in menus", () => {
  const frame = mounted();
  const scene = new THREE.Scene();
  const view = new Fc04VisualDevelopmentSystem({scene, frameState: frame});
  view.update(0, frame);
  const arrow = scene.getObjectByName("fc04_intended_material_direction");
  assert.deepEqual(arrow.position.toArray(), [12, 3, 4]);
  assert.ok(new THREE.Vector3(0, 1, 0).applyQuaternion(arrow.quaternion)
    .distanceTo(new THREE.Vector3(0, 0.6, 0.8)) < 1e-8);
  assert.equal(arrow.userData.presentationOnly, true);
  frame.statusPage = { open: true };
  view.update(0, frame);
  assert.equal(arrow.visible, false);
});

test("FC04 release, contact, resistance, denial and recovery require the corresponding witness", () => {
  const frame = mounted();
  const material = frame.interactionMaterial;
  material.selection.held = null;
  material.heldMotion = null;
  const release = {...step, ...held, releaseSequence: 8};
  material.receipts.decisions.push({kind:"silt-trajectory", outcome:"released-with-trajectory",
    step, siltElapsedSeconds: 2.4, releaseSequence: 8, launch: release});
  assert.equal(deriveFc04InteractionReadout(frame).outcome, "released");
  material.freeMotion = [{...release, startVelocity:[0,0,1], environmentalVelocityDelta:[0,0,0]}];
  assert.equal(deriveFc04InteractionReadout(frame).outcome, "released-no-contact-yet");
  material.freeMotion[0].environmentalVelocityDelta = [0,0,-0.1];
  assert.equal(deriveFc04InteractionReadout(frame).outcome, "resisted");
  material.receipts.contacts.push({...release, releaseSequence: 7});
  assert.equal(deriveFc04InteractionReadout(frame).outcome, "resisted");
  material.receipts.contacts.push({...release, surfaceId: "real-surface"});
  assert.equal(deriveFc04InteractionReadout(frame).outcome, "contact");
  material.receipts.attempts.push({...step, kind:"launch-rejected", outcome:"rejected", reason:"charge_unavailable"});
  assert.equal(deriveFc04InteractionReadout(frame).outcome, "rejected");
  material.receipts.attempts.length = 0;
  material.selection.held = held;
  assert.equal(deriveFc04InteractionReadout(frame).outcome, "recovered");
  material.siltElapsedSeconds = 3.4;
  assert.equal(deriveFc04InteractionReadout(frame).outcome, "braced");
  material.contact.inContact = false;
  const separated = deriveFc04InteractionReadout(frame);
  assert.equal(separated.imprintVisible, true);
  assert.equal(separated.contact, null);
  assert.equal(separated.outcome, "held");
});

test("FC04 D-pad distinguishes normalized opening edges from navigation", () => {
  assert.deepEqual(TABS, ["Host", "Core", "View", "Relationships"]);
  assert.equal(FC04TabFromDpad({ interactionControl: { menuEntry: "host" } }), "Host");
  assert.equal(FC04TabFromDpad({ menuDownPressed: true }), "Core");
  assert.equal(FC04TabFromDpad({ menuLeftPressed: true }), "View");
  assert.equal(FC04TabFromDpad({ menuRightPressed: true }), "Relationships");
  assert.equal(FC04TabFromDpad({ statusTabNextPressed: true }), null);
});

test("FC04 keeps Act I routes in Act I and checks the Act V mount before presentation", () => {
  for (const activeCellId of [
    "CELL_MEMBRANE_NURSERY_001",
    "CELL_SCAR_FLOW_FOLD_001",
    "CELL_SIGNAL_CHORUS_NERVE_001",
    "CELL_GRAVE_MEMORY_RESIDUE_BED_001",
    "CELL_VASCULAR_RHYTHM_ROUTE_001",
    "CELL_SILT_PRESSURE_ROUTE_001",
    "CELL_COMB_THRESHOLD_FILTER_001",
    "CELL_APERTURE_FIELDS_ARRIVAL_001"
  ]) {
    assert.equal(resolveFc04Act({
      activeCellId,
      firstSliceRuntimeMount: { activeRuntimeCellId: activeCellId }
    }), "I");
  }
  const mirror = { activeCellId: "CELL_ACT_V_MIRROR_001", fc04VisualDevelopment: { actV: {active: true} } };
  assert.equal(resolveFc04Act(mirror), "I");
  mirror.firstSliceRuntimeMount = { activeRuntimeCellId: mirror.activeCellId };
  assert.equal(resolveFc04Act(mirror), "I");
  mirror.activeHostId = "mirror-test-host";
  mirror.firstSliceRuntimeMount = { active: true, actId: "V", activeRegionId: "mirror_development",
    activeRuntimeCellId: mirror.activeCellId, mountSequence: 7 };
  mirror.actRuntime = { active: true, actId: "V", regionId: "mirror_development",
    cellId: mirror.activeCellId, hostId: mirror.activeHostId, mountSequence: 7 };
  assert.equal(resolveFc04Act(mirror), "V");
  mirror.actRuntime.mountSequence--;
  assert.equal(resolveFc04Act(mirror), "I");
});

test("FC04 visual profile keeps later acts gated and does not reclassify Act I regions", () => {
  const frame = mounted();
  const scene = new THREE.Scene();
  const view = new Fc04VisualDevelopmentSystem({scene, frameState: frame});
  view.update(0, frame);
  assert.equal(frame.fc04VisualDevelopment.activeAct, "I");
  assert.equal(frame.fc04VisualDevelopment.actI.authority, "existing_runtime");
  assert.equal(frame.fc04VisualDevelopment.actII.authority, "gated_development_space");
  assert.equal(frame.fc04VisualDevelopment.actIII.authority, "gated_development_space");
  assert.equal(frame.fc04VisualDevelopment.actIV.authority, "gated_development_space");
  assert.equal(frame.fc04VisualDevelopment.actV.authority, "gated");
  assert.equal(scene.getObjectByName("fc04_act_iii_tonal_memory_development"), undefined);
});

test("FC04-I3-V exposes named geography while preserving Act I priority", () => {
  const registry = JSON.parse(readFileSync(
    new URL("../public/data/fc04/fiveActGeography.json", import.meta.url),
    "utf8"
  ));
  assert.equal(registry.actI.status, "active");
  assert.equal(registry.actI.regions.at(-1), "Aperture Fields");
  assert.equal(registry.actII.status, "gated_development_space");
  assert.deepEqual(registry.actII.regions, [
    "Arrival Shelf Fields", "Signal Plains", "Membrane Ridges", "Gathering Grounds",
    "Bloom Storm Basin", "Charge Span", "Grave Expanse", "Host Route Overlook", "Helix Vista"
  ]);
  assert.equal(registry.actIII.status, "gated_development_space");
  assert.equal(registry.actIV.status, "gated_development_space");
  assert.equal(registry.actV.status, "gated_until_authorized_mount");
});
