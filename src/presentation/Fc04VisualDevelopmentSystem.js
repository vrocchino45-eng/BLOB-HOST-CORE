import * as THREE from "three";
import { deriveFc04InteractionReadout, resolveFc04Act } from "./Fc04InteractionReadout.js";

export class Fc04VisualDevelopmentSystem {
  constructor({ scene, frameState }) {
    this.scene = scene;
    this.frameState = frameState;
    this.actVRoot = null;
    this.actIIRoot = null;
    this.actIIIRoot = null;
    this.actIVRoot = null;
    this.aimCue = null;
    this.aimDirection = new THREE.Vector3();
  }

  update(_dt, frameState = this.frameState) {
    const act = resolveFc04Act(frameState);
    const actVAuthorized = act === "V";
    this.updateAimCue(frameState);

    if (actVAuthorized && !this.actVRoot) this.createActVPrimitiveBackdrop();
    if (this.actVRoot) this.actVRoot.visible = actVAuthorized;
    if (act === "II" && !this.actIIRoot) this.createActIIFieldBackdrop();
    if (act === "III" && !this.actIIIRoot) this.createActIIITonalBackdrop();
    if (act === "IV" && !this.actIVRoot) this.createActIVHostScaleBackdrop();
    if (this.actIIRoot) this.actIIRoot.visible = act === "II";
    if (this.actIIIRoot) this.actIIIRoot.visible = act === "III";
    if (this.actIVRoot) this.actIVRoot.visible = act === "IV";

    frameState.fc04VisualDevelopment = {
      ...(frameState.fc04VisualDevelopment ?? {}),
      schema: "blob.fc04.visual-development.v1",
      owner: "Fc04VisualDevelopmentSystem",
      activeAct: act,
      actI: { identity: "Interior Awakening / Host Nursery Band", style: "organic", authority: "existing_runtime" },
      actII: { identity: "Host Ecology / Field Band", style: "field_ecology", authority: "existing_recovered_or_unimplemented" },
      actIII: { identity: "Tonal Inversion / Strand B", style: "tonal_material_memory", authority: "existing_recovered_or_unimplemented" },
      actIV: { identity: "Host-Scale / Beyond Ecology / Integration", style: "host_scale", authority: "existing_recovered_or_unimplemented" },
      actV: {
        ...(frameState.fc04VisualDevelopment?.actV ?? {}),
        identity: "The Mirror",
        style: "monochrome_primitive",
        authority: actVAuthorized ? "authorized_mount_presentation" : "gated"
      },
      presentationOnly: true,
      changesGameplay: false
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

  createActIIFieldBackdrop() {
    const root = new THREE.Group();
    root.name = "fc04_act_ii_field_ecology_development";
    root.userData.presentationOnly = true;
    root.userData.targetingSuppressed = true;
    const material = new THREE.MeshBasicMaterial({
      color: 0x91c4a2,
      transparent: true,
      opacity: 0.10,
      wireframe: true,
      depthWrite: false
    });
    for (let index = 0; index < 5; index += 1) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(2.2 + index * 0.85, 0.018, 5, 48), material);
      ring.rotation.x = Math.PI / 2 + index * 0.08;
      ring.position.y = index * 0.16 - 0.32;
      root.add(ring);
    }
    this.scene.add(root);
    this.actIIRoot = root;
  }

  createActIIITonalBackdrop() {
    const root = new THREE.Group();
    root.name = "fc04_act_iii_tonal_memory_development";
    root.userData.presentationOnly = true;
    root.userData.targetingSuppressed = true;
    const material = new THREE.LineBasicMaterial({
      color: 0xd8d5b8,
      transparent: true,
      opacity: 0.16,
      depthWrite: false
    });
    for (let index = -3; index <= 3; index += 1) {
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array([
        index * 0.72, -2.5, -2.0, index * 0.72, 2.5, -2.0
      ]), 3));
      root.add(new THREE.Line(geometry, material));
    }
    this.scene.add(root);
    this.actIIIRoot = root;
  }

  createActIVHostScaleBackdrop() {
    const root = new THREE.Group();
    root.name = "fc04_act_iv_host_scale_development";
    root.userData.presentationOnly = true;
    root.userData.targetingSuppressed = true;
    const material = new THREE.MeshBasicMaterial({
      color: 0xbad7dc,
      transparent: true,
      opacity: 0.08,
      wireframe: true,
      depthWrite: false
    });
    for (let index = 0; index < 4; index += 1) {
      const sphere = new THREE.Mesh(new THREE.IcosahedronGeometry(3.2 + index * 2.4, 2), material);
      sphere.position.z = -6.0 - index * 2.5;
      root.add(sphere);
    }
    this.scene.add(root);
    this.actIVRoot = root;
  }
}
