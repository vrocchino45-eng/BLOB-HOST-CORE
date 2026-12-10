import { ACT_DEVELOPMENT_SPACES, MIRROR_CELL, MIRROR_MOUNT, MIRROR_ORIGIN, MIRROR_REGION,
  SURFACE_CELL, actDevelopmentAccess } from "./ActDevelopment.js";
import { LandingMode } from "./LandingMode.js";
import { ThresholdMode } from "./ThresholdMode.js";
import { HubMode } from "./HubMode.js";
import { MemoryRouteMode } from "./MemoryRouteMode.js";
import { RouteContractMode } from "./RouteContractMode.js";
import { VascularRhythmMode } from "./VascularRhythmMode.js";
import { CombThresholdMode } from "./CombThresholdMode.js";
import { ApertureFieldsArrivalMode } from "./ApertureFieldsArrivalMode.js";

// The first-slice registry contains historical act tags. New development regions publish actId explicitly.
const authoredActId = region => region.actId ?? "I";

export class ModeController {
  constructor({
    regionRegistry,
    cameraProfileRegistry,
    visualLanguageRegistry,
    frameState,
    runtimeProfile = null,
    actDevelopmentNavigation = null
  }) {
    if (!regionRegistry || !cameraProfileRegistry || !visualLanguageRegistry || !frameState) {
      throw new Error("[ModeController] registries and frameState are required.");
    }

    this.regionRegistry = regionRegistry;
    this.cameraProfileRegistry = cameraProfileRegistry;
    this.visualLanguageRegistry = visualLanguageRegistry;
    this.frameState = frameState;
    this.runtimeProfile = runtimeProfile ?? {
      id: "FIRST_SLICE_RUNTIME_PROFILE_FALLBACK",
      pass: "compatibility",
      sharedSystemIds: [],
      dormantCompatibilitySystemIds: [],
      regions: {}
    };
    this.actDevelopmentNavigation = actDevelopmentNavigation;
    this.lastMountKey = null;
    this.mountSequence = 0;
    this.modes = new Map([
      ["mirror_development", new RouteContractMode({
        id: "mirror_development_mode", label: "Mirror Development", runtimeMount: MIRROR_MOUNT
      })],
      ["landing", new LandingMode(this.runtimeProfile.regions?.surface_wake ?? null)],
      ["threshold", new ThresholdMode(this.runtimeProfile.regions?.guide_threshold ?? null)],
      ["hub", new HubMode(this.runtimeProfile.regions?.hub_chamber ?? null)],
      ["memory_route", new MemoryRouteMode(this.runtimeProfile.regions?.grave_memory_route ?? null)],
      ["vascular_rhythm", new VascularRhythmMode(
        this.runtimeProfile.regions?.vascular_route ?? null
      )],
      ["silt_route_contract", new RouteContractMode({
        id: "silt_route_contract_mode",
        label: "Silt Pressure Mode",
        runtimeMount: this.runtimeProfile.regions?.silt_burrow_route ?? null
      })],
      ["comb_threshold", new CombThresholdMode(
        this.runtimeProfile.regions?.comb_threshold ?? null
      )],
      ["aperture_fields_arrival", new ApertureFieldsArrivalMode(
        this.runtimeProfile.regions?.aperture_fields ?? null
      )]
    ]);
  }

  update(_dt, frameState) {
    this.actDevelopmentNavigation?.update(frameState);
    const mirror = frameState.activeCellId === MIRROR_CELL && Boolean(this.actDevelopmentNavigation?.returnPoint);
    const surface = mirror ? this.regionRegistry.getByRuntimeCellId(SURFACE_CELL) : null;
    const region = mirror && surface ? { ...MIRROR_REGION, cameraProfile: surface.cameraProfile,
      visualLanguage: surface.visualLanguage, regionType: "development_region",
      hostFunction: "shared physical interaction in a primitive environment" }
      : this.regionRegistry.getByRuntimeCellId(frameState.activeCellId);

    if (!region) {
      frameState.currentMode = {
        id: "legacy_route_mode",
        label: "Legacy Route Compatibility Mode",
        regionId: "outside_first_slice",
        runtimeCellId: frameState.activeCellId,
        sceneBehaviorOwner: "LegacyRouteCompatibilityAdapter",
        implementationStatus: "outside_hc006i_first_slice_rebind"
      };
      this.publishRuntimeMount(frameState, null, frameState.currentMode, null);
      this.publishOwnership(frameState, null, frameState.currentMode);
      return;
    }

    const mode = this.modes.get(region.movementMode);
    if (!mode) throw new Error(`[ModeController] no mode for movementMode ${region.movementMode}`);

    const cameraProfile = this.cameraProfileRegistry.get(region.cameraProfile);
    const visualLanguage = this.visualLanguageRegistry.get(region.visualLanguage);
    const description = mode.describe({ region, cameraProfile, visualLanguage });

    frameState.currentMode = {
      ...description,
      actId: authoredActId(region),
      presentationProfile: region.presentationProfile ?? "organic",
      runtimeCellId: frameState.activeCellId,
      sourceAuthority: "HOST_CORE_Blueprint_v1_reference_docs.zip",
      ownershipPass: "HC-016M"
    };

    this.publishRuntimeMount(frameState, region, frameState.currentMode, mode);
    this.publishOwnership(frameState, region, frameState.currentMode);
  }

  publishRuntimeMount(frameState, region, currentMode, mode) {
    const regionId = region?.id ?? "outside_first_slice";
    const profileMount = mode?.runtimeMount ?? this.runtimeProfile.regions?.[regionId] ?? null;
    const regionSystems = profileMount?.systemIds ?? [];
    const actId = region ? authoredActId(region) : null;
    const sharedSystemIds = profileMount?.sharedSystemIds ?? this.runtimeProfile.sharedSystemIds ?? [];
    const activeSystemIds = region
      ? [...new Set([...sharedSystemIds, ...regionSystems])]
      : [];

    const mountKey = JSON.stringify([frameState.activeHostId, actId, regionId, frameState.activeCellId]);
    if (mountKey !== this.lastMountKey) {
      this.mountSequence += 1;
      this.lastMountKey = mountKey;
    }

    frameState.firstSliceRuntimeMount = {
      pass: "HC-016M",
      profileId: this.runtimeProfile.id ?? "FIRST_SLICE_RUNTIME_PROFILE_FALLBACK",
      profilePass: this.runtimeProfile.pass ?? "compatibility",
      bootPolicy: this.runtimeProfile.bootPolicy ?? "first_slice_only",
      sourceAuthority: this.runtimeProfile.sourceAuthority ?? "HOST_CORE_Blueprint_v1_reference_docs.zip",
      active: Boolean(region),
      mountSequence: this.mountSequence,
      actId,
      activeRegionId: regionId,
      activeRuntimeCellId: frameState.activeCellId,
      activeModeId: currentMode.id,
      modeOwner: currentMode.sceneBehaviorOwner,
      gameplayOwner: profileMount?.gameplayOwner ?? currentMode.sceneBehaviorOwner,
      presentationOwner: profileMount?.presentationOwner ?? "none",
      cameraOwner: profileMount?.cameraOwner ?? "none",
      transitionOwner: profileMount?.transitionOwner ?? "none",
      destinationRegionId: profileMount?.destinationRegionId ?? "none",
      sharedSystemIds: [...sharedSystemIds],
      regionSystemIds: [...regionSystems],
      activeSystemIds,
      activeSystemCount: activeSystemIds.length,
      activeUpdateBudget: profileMount?.activeUpdateBudget ?? activeSystemIds.length,
      dormantCompatibilitySystemIds: [...(this.runtimeProfile.dormantCompatibilitySystemIds ?? [])],
      dormantCompatibilitySystemCount: (this.runtimeProfile.dormantCompatibilitySystemIds ?? []).length,
      dormantCompatibilityRegistered: false,
      ownershipRule: this.runtimeProfile.ownershipRule
        ?? "The active mode mounts region systems. UI remains read-only.",
      mountStatus: region ? "active_region_mounted" : "outside_first_slice_no_region_mount"
    };
    frameState.actRuntime = {
      active: Boolean(region), actId, regionId, cellId: frameState.activeCellId,
      hostId: frameState.activeHostId, mountSequence: this.mountSequence,
      presentationProfile: currentMode.presentationProfile ?? null,
      origin: actId === "V" ? MIRROR_ORIGIN : null,
      owner: "ModeController", developmentSpaces: ACT_DEVELOPMENT_SPACES,
      access: actDevelopmentAccess(frameState)
    };
  }

  publishOwnership(frameState, region, currentMode) {
    frameState.firstSliceRuntimeOwnership = {
      pass: "HC-016M",
      active: Boolean(region),
      firstSlicePath: ["surface_wake", "guide_threshold", "hub_chamber"],
      act1PreviewPath: [
        "surface_wake",
        "guide_threshold",
        "hub_chamber",
        "grave_memory_route",
        "vascular_route",
        "silt_burrow_route",
        "comb_threshold",
        "aperture_fields"
      ],
      activeRuntimeCellId: frameState.activeCellId,
      activeRegionId: region?.id ?? "outside_first_slice",
      activeModeId: currentMode.id,
      modeOwner: currentMode.sceneBehaviorOwner,
      gameplayOwner: currentMode.gameplayOwner ?? currentMode.sceneBehaviorOwner,
      presentationOwner: currentMode.presentationOwner ?? "none",
      cameraOwner: currentMode.cameraOwner ?? "none",
      regionOwner: "RegionRegistry",
      objectiveOwner: "ObjectiveSystem",
      gateOwner: "LocalCellBoundaryMorphSystem",
      visualOwner: "VisualLanguageRegistry",
      promptOwner: "GuidePromptSystem",
      hudOwnership: "read_only",
      authoredContentSource: "act1RuntimeProfile_HC016M.json + firstSliceRegions_HC006I.json",
      signalChorusClassification: region?.id === "hub_chamber"
        ? "legacy runtime-cell adapter contained by HubMode; no parallel Signal Chorus runtime"
        : "not_active",
      sourceRule: "Modes mount scene behavior. Systems execute reusable gameplay only while mounted. Registries own authored content. UI displays state only.",
      activeSystemCount: frameState.firstSliceRuntimeMount?.activeSystemCount ?? 0,
      dormantCompatibilitySystemCount: frameState.firstSliceRuntimeMount?.dormantCompatibilitySystemCount ?? 0,
      mappingStatus: region?.actId === "V" ? "explicit_authored_mirror_development_mount"
        : region ? "explicit_authored_act1_mapping" : "outside_authored_act1_mount"
    };
  }
}
