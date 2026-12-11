import * as THREE from "three";
import { deriveFc04InteractionReadout, resolveFc04Act } from "./Fc04InteractionReadout.js";

const isWorldPosition = value => Array.isArray(value) && value.length === 3 && value.every(Number.isFinite);
const CHARGE_ARC_SEGMENTS = 64;

export class Fc04VisualDevelopmentSystem {
  constructor({ scene, frameState, targetingSystem = null }) {
    this.scene = scene;
    this.frameState = frameState;
    this.targetingSystem = targetingSystem;
    this.actVRoot = null;
    this.aimCue = null;
    this.aimEndpointCue = null;
    this.aimDirection = new THREE.Vector3();
    this.aimEndpointPosition = new THREE.Vector3();
    this.selectionCue = null;
    this.custodyCue = null;
    this.chargeCue = null;
    this.cuePosition = new THREE.Vector3();
    this.cueScale = new THREE.Vector3();
    this.cueQuaternion = new THREE.Quaternion();
    this.createInteractionCues();
  }

  update(_dt, frameState = this.frameState) {
    const act = resolveFc04Act(frameState);
    const actVAuthorized = act === "V";
    const readout = deriveFc04InteractionReadout(frameState);
    this.updateAimCue(frameState, readout);
    this.updateInteractionCues(frameState, readout);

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
    frameState.fc04VisualDevelopment.interactionCues = {
      selection: this.selectionCue?.visible === true,
      custody: this.custodyCue?.visible === true,
      charge: this.chargeCue?.visible === true,
      intendedAim: this.aimCue?.visible === true,
      intendedAimEndpoint: this.aimEndpointCue?.visible === true,
      owner: "Fc04VisualDevelopmentSystem",
      gameplayAuthority: false
    };
  }

  updateAimCue(frameState, readout) {
    const aim = this.isWorldInteractionVisible(frameState) ? readout.aim : null;
    if (!aim) {
      if (this.aimCue) this.aimCue.visible = false;
      if (this.aimEndpointCue) this.aimEndpointCue.visible = false;
      return;
    }
    if (!this.aimCue) {
      this.aimCue = new THREE.ArrowHelper();
      this.aimCue.name = "fc04_intended_material_direction";
      this.aimCue.userData.presentationOnly = true;
      this.aimCue.userData.targetingSuppressed = true;
      this.aimCue.userData.semantic = "intended_material_direction_not_actual_trajectory";
      this.scene.add(this.aimCue);

      const endpointMaterial = new THREE.MeshBasicMaterial({
        color: 0xa5f2ff, transparent: true, opacity: 0.98,
        depthTest: false, depthWrite: false
      });
      this.aimEndpointCue = new THREE.Mesh(
        new THREE.TorusGeometry(0.2, 0.035, 8, 32), endpointMaterial
      );
      this.aimEndpointCue.name = "fc04_intended_aim_endpoint";
      this.aimEndpointCue.userData.presentationOnly = true;
      this.aimEndpointCue.userData.targetingSuppressed = true;
      this.aimEndpointCue.userData.semantic = "intended_direction_not_material_trajectory";
      this.scene.add(this.aimEndpointCue);
    }
    this.aimCue.visible = true;
    this.aimCue.position.fromArray(aim.origin);
    this.aimCue.setDirection(this.aimDirection.fromArray(aim.direction));
    this.aimCue.setLength(4.0, 0.72, 0.52);
    this.aimCue.setColor(readout.launchReady ? 0xffd08c : 0xa5f2ff);
    this.aimEndpointPosition.fromArray(aim.origin).addScaledVector(this.aimDirection, 4.0);
    this.aimEndpointCue.position.copy(this.aimEndpointPosition);
    this.targetingSystem?.camera?.getWorldQuaternion(this.cueQuaternion);
    this.aimEndpointCue.quaternion.copy(this.cueQuaternion);
    this.aimEndpointCue.material.color.set(readout.launchReady ? 0xffd08c : 0xa5f2ff);
    this.aimEndpointCue.visible = true;
  }

  isWorldInteractionVisible(frameState) {
    return frameState.statusPage?.open !== true && frameState.input?.interactionControl?.world === true;
  }

  createInteractionCues() {
    const selectionMaterial = new THREE.MeshBasicMaterial({
      color: 0xbaf8ff, transparent: true, opacity: 0.96,
      depthTest: false, depthWrite: false
    });
    this.selectionCue = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.035, 8, 40), selectionMaterial);
    this.selectionCue.name = "fc04_selected_target_halo";
    this.selectionCue.visible = false;
    this.selectionCue.userData.presentationOnly = true;
    this.selectionCue.userData.targetingSuppressed = true;
    this.scene.add(this.selectionCue);

    const custodyMaterial = new THREE.MeshBasicMaterial({
      color: 0x8cefff, wireframe: true, transparent: true, opacity: 0.94,
      depthWrite: false
    });
    this.custodyCue = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), custodyMaterial);
    this.custodyCue.name = "fc04_material_custody_cage";
    this.custodyCue.visible = false;
    this.custodyCue.userData.presentationOnly = true;
    this.custodyCue.userData.targetingSuppressed = true;
    this.scene.add(this.custodyCue);

    const positions = new Float32Array((CHARGE_ARC_SEGMENTS + 1) * 3);
    for (let index = 0; index <= CHARGE_ARC_SEGMENTS; index += 1) {
      const angle = (index / CHARGE_ARC_SEGMENTS) * Math.PI * 2;
      positions[index * 3] = Math.cos(angle) * 0.58;
      positions[index * 3 + 1] = Math.sin(angle) * 0.58;
      positions[index * 3 + 2] = 0.04;
    }
    const chargeGeometry = new THREE.BufferGeometry();
    chargeGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    chargeGeometry.setDrawRange(0, 0);
    const chargeMaterial = new THREE.LineBasicMaterial({
      color: 0xa5f2ff, transparent: true, opacity: 0.96, depthWrite: false
    });
    this.chargeCue = new THREE.Line(chargeGeometry, chargeMaterial);
    this.chargeCue.name = "fc04_material_charge_arc";
    this.chargeCue.visible = false;
    this.chargeCue.userData.presentationOnly = true;
    this.chargeCue.userData.targetingSuppressed = true;
    this.scene.add(this.chargeCue);
  }

  updateInteractionCues(frameState, readout) {
    const visible = this.isWorldInteractionVisible(frameState);
    const selected = visible && readout.selection
      ? this.targetingSystem?.candidateSnapshotsById?.get(readout.selection)
      : null;
    const selectedRoot = selected?.root;
    if (selectedRoot?.isObject3D && selectedRoot.visible) {
      selectedRoot.updateWorldMatrix(true, false);
      selectedRoot.getWorldPosition(this.cuePosition);
      selectedRoot.getWorldScale(this.cueScale);
      const radius = Math.max(0.46, Math.min(1.8, Math.max(...this.cueScale.toArray().map(Math.abs)) * 0.86));
      this.selectionCue.position.copy(this.cuePosition);
      this.selectionCue.scale.setScalar(radius);
      this.targetingSystem?.camera?.getWorldQuaternion(this.cueQuaternion);
      this.selectionCue.quaternion.copy(this.cueQuaternion);
      this.selectionCue.visible = true;
    } else {
      this.selectionCue.visible = false;
    }

    const material = frameState.interactionMaterial;
    const aimOrigin = material?.selection?.aimOrigin;
    const held = visible && readout.custody === "held" && readout.heldUnitId
      && aimOrigin?.space === "world" && isWorldPosition(aimOrigin.position);
    if (!held) {
      this.custodyCue.visible = false;
      this.chargeCue.visible = false;
      return;
    }

    this.cuePosition.fromArray(aimOrigin.position);
    this.custodyCue.position.copy(this.cuePosition);
    this.custodyCue.scale.setScalar(0.34);
    this.custodyCue.material.color.set(readout.launchReady ? 0xffd08c : 0x8cefff);
    this.custodyCue.visible = true;

    const progress = Math.max(0, Math.min(1, readout.chargeProgress01));
    this.chargeCue.position.copy(this.cuePosition);
    this.chargeCue.material.color.set(readout.launchReady ? 0xffd08c : 0xa5f2ff);
    this.chargeCue.geometry.setDrawRange(0, progress > 0
      ? Math.min(CHARGE_ARC_SEGMENTS + 1, Math.ceil(progress * CHARGE_ARC_SEGMENTS) + 1)
      : 0);
    this.chargeCue.visible = progress > 0;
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

    const pointGeometry = new THREE.BufferGeometry();
    pointGeometry.setFromPoints([new THREE.Vector3(0, 3.2, -1.0)]);
    const point = new THREE.Points(pointGeometry, new THREE.PointsMaterial({
      color: 0xffffff, size: 9, sizeAttenuation: false
    }));
    point.name = "fc04_act_v_point";
    root.add(point);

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
