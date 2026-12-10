import * as THREE from "three";
import { deriveFc04InteractionReadout, resolveFc04Act } from "./Fc04InteractionReadout.js";

export const FIVE_ACT_GEOGRAPHY = Object.freeze({
  actI: Object.freeze({
    status: "active",
    label: "Interior Awakening / Host Nursery Band",
    geography: "anatomical_band",
    regions: Object.freeze(["Surface Wake", "Scar / Guide Threshold", "Hub Chamber", "Grave", "Vascular", "Silt", "Comb Threshold", "Aperture Fields"])
  }),
  actII: Object.freeze({
    status: "gated_development_space",
    label: "Host Ecology / Field Band",
    geography: "connected_sandbox",
    regions: Object.freeze(["Arrival Shelf Fields", "Signal Plains", "Membrane Ridges", "Gathering Grounds", "Bloom Storm Basin", "Charge Span", "Grave Expanse", "Host Route Overlook", "Helix Vista"])
  }),
  actIII: Object.freeze({
    status: "gated_development_space",
    label: "Tonal Inversion / Strand B",
    geography: "anatomical_expansion_with_inversion",
    regions: Object.freeze(["Inverted Shelf", "B-Strand Threshold", "Inorganic Ocean Strings", "Worker Tendril Route", "Shadow Host Basin", "Seed Exchange Chamber", "Reverse Threshold Organ", "Mirrored Aperture", "Octave Spine"])
  }),
  actIV: Object.freeze({
    status: "gated_development_space",
    label: "Host-Scale / Beyond Ecology / Integration",
    geography: "expansive_anatomical_integration",
    regions: Object.freeze(["Twin Strand Confluence", "Octave Lattice", "Core Choir Fields", "Beyond Shell", "Great Host Interior", "Final Integration Route"])
  }),
  actV: Object.freeze({
    status: "gated_until_authorized_mount",
    label: "The Mirror",
    geometry: Object.freeze(["point", "line", "circle", "triangle", "square"])
  })
});

export class Fc04VisualDevelopmentSystem {
  constructor({ scene, frameState }) {
    this.scene = scene;
    this.frameState = frameState;
    this.actVRoot = null;
    this.aimCue = null;
    this.aimDirection = new THREE.Vector3();
  }

  update(_dt, frameState = this.frameState) {
    const act = resolveFc04Act(frameState);
    const actVAuthorized = act === "V";
    this.updateAimCue(frameState);

    if (actVAuthorized && !this.actVRoot) this.createActVPrimitiveBackdrop();
    if (this.actVRoot) {
      this.actVRoot.visible = actVAuthorized;
      if (actVAuthorized) this.actVRoot.position.fromArray(frameState.actRuntime.origin);
    }
    frameState.fc04VisualDevelopment = {
      ...(frameState.fc04VisualDevelopment ?? {}),
      schema: "blob.fc04.visual-development.v1",
      owner: "Fc04VisualDevelopmentSystem",
      activeAct: act,
      actI: { identity: "Interior Awakening / Host Nursery Band", style: "organic", authority: "existing_runtime" },
      actII: { identity: "Host Ecology / Field Band", style: "field_ecology", authority: "gated_development_space" },
      actIII: { identity: "Tonal Inversion / Strand B", style: "tonal_material_memory", authority: "gated_development_space" },
      actIV: { identity: "Host-Scale / Beyond Ecology / Integration", style: "host_scale", authority: "gated_development_space" },
      actV: {
        ...(frameState.fc04VisualDevelopment?.actV ?? {}),
        active: actVAuthorized,
        identity: "The Mirror",
        style: "monochrome_primitive",
        authority: actVAuthorized ? "authorized_mount_presentation" : "gated"
      },
      presentationOnly: true,
      changesGameplay: false
    };
    frameState.fc04FiveActDevelopment = {
      schema: "blob.fc04.five-act-development.v1",
      owner: "Fc04VisualDevelopmentSystem",
      activeAct: act,
      geography: FIVE_ACT_GEOGRAPHY,
      actIActive: true,
      laterActsGated: true,
      presentationOnly: true
    };
  }

  updateAimCue(frameState) {
    const readout = deriveFc04InteractionReadout(frameState);
    const aim = frameState.statusPage?.open || frameState.input?.interactionControl?.world !== true ? null : readout.aim;
    if (!aim) {
      if (this.aimCue) this.aimCue.visible = false;
      return;
    }
    if (!this.aimCue) {
      this.aimCue = new THREE.ArrowHelper();
      this.aimCue.name = "fc04_intended_material_direction";
      this.aimCue.userData.presentationOnly = true;
      this.aimCue.userData.targetingSuppressed = true;
      this.scene.add(this.aimCue);
    }
    this.aimCue.visible = true;
    this.aimCue.position.fromArray(aim.origin);
    this.aimCue.setDirection(this.aimDirection.fromArray(aim.direction));
    this.aimCue.setLength(2.4 + 0.6 * readout.chargeProgress01, 0.48, 0.38);
    this.aimCue.setColor(readout.launchReady ? 0xffd08c : 0xa5f2ff);
  }

  createActVPrimitiveBackdrop() {
    const root = new THREE.Group();
    root.name = "fc04_act_v_monochrome_primitive_development";
    root.userData.presentationOnly = true;
    root.userData.targetingSuppressed = true;

    const material = new THREE.MeshBasicMaterial({
      color: 0xf2f6f7,
      transparent: true,
      opacity: 0.42,
      wireframe: true,
      depthWrite: false
    });
    const ring = new THREE.Mesh(new THREE.RingGeometry(1.6, 1.64, 64), material);
    ring.name = "fc04_act_v_circle";
    root.add(ring);

    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array([
      -3.2, 0, -1.5, 3.2, 0, -1.5
    ]), 3));
    const line = new THREE.Line(lineGeometry, new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.38,
      depthWrite: false
    }));
    line.name = "fc04_act_v_line";
    root.add(line);

    const triangle = new THREE.Mesh(new THREE.ConeGeometry(0.9, 1.6, 3), material);
    triangle.name = "fc04_act_v_triangle";
    triangle.position.set(-2.4, 2.0, -1.0);
    root.add(triangle);

    const square = new THREE.Mesh(new THREE.BoxGeometry(1.45, 1.45, 0.12), material);
    square.name = "fc04_act_v_square";
    square.position.set(2.4, 2.0, -1.0);
    root.add(square);

    this.scene.add(root);
    this.actVRoot = root;
  }

}
