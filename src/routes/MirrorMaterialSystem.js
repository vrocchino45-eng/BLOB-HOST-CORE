import * as THREE from "three";
import { MaterialIdentityLedger } from "../ecology/MaterialIdentityLedger.js";
import { SiltPressureRouteSystem } from "./SiltPressureRouteSystem.js";
import { MIRROR_CELL, MIRROR_MATERIAL_SCHEMA, MIRROR_MATERIAL_SYSTEM, MIRROR_ORIGIN, MIRROR_REGION } from "../modes/ActDevelopment.js";

const materialMount = Object.freeze({
  cellId: MIRROR_CELL, systemId: MIRROR_MATERIAL_SYSTEM, owner: "MirrorMaterialSystem",
  schema: MIRROR_MATERIAL_SCHEMA, label: "Mirror specimen"
});

const specimens = Object.freeze([
  Object.freeze({ id: "mirror-specimen-01", position: Object.freeze([0, 0, -0.82]) }),
  Object.freeze({ id: "mirror-specimen-02", position: Object.freeze([1.3, 0.3, -1.4]) })
]);
const contact = Object.freeze({
  id: "mirror-receiving-surface", center: Object.freeze([0, 0, -2.06]), radii: Object.freeze([0.78, 0.8, 0.85])
});

// The authored adapter uses the existing route's material routines. It does not
// mount the Silt route, its native circulation, seat, chemistry, or Host writer.
export class MirrorMaterialSystem extends SiltPressureRouteSystem {
  constructor(config) {
    super({ ...config, materialMount });
    this.lastMirrorPulseId = null;
  }

  init() {
    this.root = new THREE.Group();
    this.root.name = "mirror_physical_material";
    this.root.position.fromArray(MIRROR_ORIGIN);
    this.entryAnchor.copy(this.root.position);
    this.materialIdentity = new MaterialIdentityLedger({ originRegion: MIRROR_REGION.id, originSignature: "mirror-primitives-v1" });
    this.livingCycle = { active: true, units: [] };
    const grainMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const grainGeometry = new THREE.SphereGeometry(0.13, 18, 12);
    for (const specimen of specimens) {
      const body = new THREE.Mesh(grainGeometry, grainMaterial);
      body.name = specimen.id;
      body.position.fromArray(specimen.position);
      body.userData.materialId = specimen.id;
      this.root.add(body);
      this.livingMatterMeshes.push({ body });
      this.livingCycle.units.push({ id: specimen.id, phase: "settled", generation: 0 });
      this.materialIdentity.register({ id: specimen.id, mass: 1, composition: { mineral: 1 } });
    }

    this.freeMaterialSurface = contact;
    const receiver = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16),
      new THREE.MeshBasicMaterial({ color: 0x77848d, transparent: true, opacity: 0.55, wireframe: true }));
    receiver.name = contact.id;
    receiver.position.fromArray(contact.center);
    receiver.scale.fromArray(contact.radii);
    receiver.userData.targetingSuppressed = true;
    this.root.add(receiver);
    this.scene.add(this.root);
    this.root.visible = false;
  }

  onRuntimeMount(frameState) {
    this.active = true;
    this.mountCount += 1;
    this.materialAcquisition = null;
    this.lastMirrorPulseId = frameState.input?.pulseEventId ?? null;
    this.root.visible = true;
    this.publishMaterial(frameState);
  }

  onRuntimeUnmount(frameState) {
    this.cleanupMaterialCustody(frameState, "mirror-unmounted");
    this.finishGripRelease(frameState);
    this.heldPulsePending = false;
    this.siltAimCandidateId = null;
    this.active = false;
    this.root.visible = false;
    if (frameState.interactionMaterial?.schema === MIRROR_MATERIAL_SCHEMA) frameState.interactionMaterial = null;
  }

  update(dt, frameState) {
    if (!this.readHeldMotionStep(frameState)) return;
    this.elapsed += dt;
    this.localPlayer.copy(this.playerRoot.position).sub(this.entryAnchor);
    const input = frameState.input;
    if (input?.pulsePressed && input.pulseEventId !== this.lastMirrorPulseId) {
      this.lastMirrorPulseId = input.pulseEventId;
      this.heldPulsePending = Boolean(this.siltGrip.heldId);
    }
    this.updateSiltGrip(frameState, dt);
    for (const unit of this.livingCycle.units) {
      this.materialIdentity.transfer(unit.id, unit.id === this.siltGrip.heldId ? "grip" : "environment", "individual");
    }
    this.advanceSiltTrajectories(dt, frameState);
    for (const [index, mesh] of this.livingMatterMeshes.entries()) {
      const id = specimens[index].id;
      const position = id === this.siltGrip.heldId ? this.siltGrip.position : this.siltResolvedTrajectories.get(id)?.position;
      mesh.body.position.fromArray(position ?? specimens[index].position);
    }
    this.publishMaterial(frameState);
  }

  copyNativeGrainPosition(_unit, index, target) {
    return target.fromArray(specimens[index].position);
  }

  publishMaterial(frameState) {
    frameState.interactionMaterial = this.readMaterialPublication(frameState, this.active).materialInteraction;
  }
}
