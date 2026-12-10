import { MIRROR_CELL, MIRROR_ORIGIN, SURFACE_CELL, actDevelopmentAccess } from "./ActDevelopment.js";

export class ActDevelopmentNavigation {
  constructor({ player, captureCamera, restoreCamera, mountMovement }) {
    this.player = player;
    this.captureCamera = captureCamera;
    this.restoreCamera = restoreCamera;
    this.mountMovement = mountMovement;
    this.returnPoint = null;
    this.sequence = 0;
    this.last = null;
  }

  update(frame) {
    const offered = actDevelopmentAccess(frame);
    if (!offered || frame.input?.interactionControl?.menuAction !== offered) return;
    const from = frame.activeCellId;
    if (offered === "enter_mirror" && !this.returnPoint) {
      this.returnPoint = {
        hostId: frame.activeHostId, cellId: from, position: this.player.position.toArray(),
        camera: this.captureCamera(), physicalFeel: frame.physicalFeel
      };
      this.player.position.fromArray(MIRROR_ORIGIN);
      frame.activeCellId = MIRROR_CELL;
      frame.physicalFeel = {
        pressure: 0, viscosity: 0, flowVector: { x: 0, y: 0, z: 0 },
        movementBounds: { center: MIRROR_ORIGIN, radii: { x: 8, y: 5, z: 10 },
          boundaryBehavior: "authored_mirror_development_envelope", tuningOwner: "MirrorDevelopmentRegion" }
      };
      this.mountMovement(MIRROR_ORIGIN, true);
    } else if (offered === "return_to_surface" && this.returnPoint?.cellId === SURFACE_CELL
      && this.returnPoint.hostId === frame.activeHostId) {
      const point = this.returnPoint;
      this.player.position.fromArray(point.position);
      frame.activeCellId = point.cellId;
      frame.physicalFeel = point.physicalFeel;
      this.mountMovement(point.position, false);
      this.restoreCamera(point.camera);
      this.returnPoint = null;
    } else return;
    this.player.updateMatrixWorld(true);
    this.last = { sequence: ++this.sequence, action: offered, hostId: frame.activeHostId,
      fromCellId: from, toCellId: frame.activeCellId, frame: frame.frame };
    frame.actDevelopmentTravel = this.last;
  }
}
