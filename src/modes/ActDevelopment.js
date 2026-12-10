import { localChemistryTransitionReason } from "../chemistry/LocalChemistryContextSystem.js";

export const SURFACE_CELL = "CELL_MEMBRANE_NURSERY_001";
export const MIRROR_CELL = "CELL_ACT_V_MIRROR_001";
export const MIRROR_MATERIAL_SYSTEM = "mirrorMaterialSystem";
export const MIRROR_MATERIAL_SCHEMA = "blob.mirror.material-interaction.v1";
export const MIRROR_ORIGIN = Object.freeze([128, 0, 0]);

export const ACT_DEVELOPMENT_SPACES = Object.freeze([
  { actId: "I", id: "interior_awakening", status: "campaign", displayName: "Interior Awakening" },
  { actId: "II", id: "host_ecology", status: "registered_geography_pending", displayName: "Host Ecology",
    regions: Object.freeze(["Arrival Shelf Fields", "Signal Plains", "Membrane Ridges", "Gathering Grounds",
      "Bloom Storm Basin", "Charge Span", "Grave Expanse", "Host Route Overlook", "Helix Vista"]) },
  { actId: "III", id: "tonal_inversion", status: "registered_geography_pending", displayName: "Tonal Inversion / Strand B" },
  { actId: "IV", id: "host_scale", status: "registered_geography_pending", displayName: "Host-Scale Integration" },
  { actId: "V", id: "mirror_development", status: "authored_development_mount", displayName: "The Mirror" }
].map(Object.freeze));

export const MIRROR_REGION = Object.freeze({
  actId: "V", id: "mirror_development", displayName: "The Mirror · Development",
  name: "The Mirror · Development", runtimeCellId: MIRROR_CELL,
  movementMode: "mirror_development", presentationProfile: "monochrome_primitive"
});

export const MIRROR_MOUNT = Object.freeze({
  gameplayOwner: "MirrorMaterialSystem", presentationOwner: "Fc04VisualDevelopmentSystem",
  cameraOwner: "GameRuntimeCameraRig", transitionOwner: "ModeController",
  systemIds: Object.freeze([MIRROR_MATERIAL_SYSTEM]),
  sharedSystemIds: Object.freeze(["targetingSystem", "orbiterSystem", "inspectionCameraSystem"])
});

export function actDevelopmentAccess(frame) {
  const mount = frame.firstSliceRuntimeMount;
  if (!mount?.active || mount.activeRuntimeCellId !== frame.activeCellId
    || localChemistryTransitionReason(frame)
    || frame.inspectionCamera?.active || frame.inspectionCamera?.coreWorkActive
    || frame.tightInspectionCamera?.active) return null;
  if (frame.activeCellId === SURFACE_CELL && mount.actId === "I") return "enter_mirror";
  if (frame.activeCellId === MIRROR_CELL && mount.actId === "V") return "return_to_surface";
  return null;
}

// The same ModeController allocates the mount sequence and hands lifecycle to SystemRegistry.
export function readActMount(frame) {
  const act = frame.actRuntime;
  const mount = frame.firstSliceRuntimeMount;
  if (!act?.active || !mount?.active || act.cellId !== frame.activeCellId
    || act.cellId !== mount.activeRuntimeCellId || act.regionId !== mount.activeRegionId
    || act.mountSequence !== mount.mountSequence || act.actId !== mount.actId
    || act.hostId !== frame.activeHostId) return null;
  return act;
}
