import assert from "node:assert/strict";
import { test } from "node:test";
import {
  deriveFc04InteractionReadout,
  resolveFc04Act,
  FC04TabFromDpad
} from "../src/presentation/Fc04InteractionReadout.js";
import { TABS } from "../src/ui/StatusPageSystem.js";

test("FC04 readout consumes existing selection, custody and release state only", () => {
  const frame = {
    activeCellId: "CELL_SILT_PRESSURE_ROUTE_001",
    siltPressureRoute: {
      materialInteraction: {
        selection: {
          targeted: { unitId: "target-1" },
          held: { unitId: "grain-1", quantity: 1 }
        },
        intent: {
          chargeProgress01: 0.625,
          launchReady: true,
          launchAttempted: true,
          direction: [0, 0, 1]
        },
        heldMotion: { netDistance: 0.35 },
        freeMotion: [],
        contact: { braced: true, imprinted: true },
        inventory: { totalQuantity: 8 }
      }
    }
  };
  const readout = deriveFc04InteractionReadout(frame);
  assert.equal(readout.schema, "blob.fc04.interaction-readout.v1");
  assert.equal(readout.act, "III");
  assert.equal(readout.custody, "held");
  assert.equal(readout.heldUnitId, "grain-1");
  assert.equal(readout.selection, "grain-1");
  assert.equal(readout.chargeProgress01, 0.625);
  assert.equal(readout.launchReady, true);
  assert.equal(readout.actualMotion, "moving");
  assert.equal(readout.outcome, "release-authorized");
  assert.equal(readout.authority, "read-only");
});

test("FC04 readout does not invent selection or success", () => {
  const readout = deriveFc04InteractionReadout({
    activeCellId: "CELL_MEMBRANE_NURSERY_001"
  });
  assert.equal(readout.selection, null);
  assert.equal(readout.custody, "none");
  assert.equal(readout.launchReady, false);
  assert.equal(readout.actualMotion, "stationary");
  assert.equal(readout.outcome, "none");
  assert.equal(resolveFc04Act({ activeCellId: "CELL_APERTURE_FIELDS_ARRIVAL_001" }), "IV");
});

test("FC04 D-pad menu uses one shared four-direction mapping", () => {
  assert.deepEqual(TABS, ["Host", "Core", "View", "Relationships"]);
  assert.equal(FC04TabFromDpad({ menuUpPressed: true }), "Host");
  assert.equal(FC04TabFromDpad({ menuDownPressed: true }), "Core");
  assert.equal(FC04TabFromDpad({ menuLeftPressed: true }), "View");
  assert.equal(FC04TabFromDpad({ menuRightPressed: true }), "Relationships");
  assert.equal(FC04TabFromDpad({}), null);
});

test("Act V primitive state remains gated until an authorized mount", () => {
  assert.equal(resolveFc04Act({
    activeCellId: "CELL_ACT_V_MIRROR_001",
    fc04VisualDevelopment: { actV: { active: true } }
  }), "V");
  assert.equal(resolveFc04Act({
    activeCellId: "CELL_ACT_V_MIRROR_001",
    fc04VisualDevelopment: { actV: { active: false } }
  }), "I");
});
