import assert from "node:assert/strict";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { parseArguments, validateCurrentSiltFlowContract } from "./validateCurrentSiltFlowContract.mjs";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const SELECTION = {
  contractId: "CURRENT-SILT-FLOW-DEV03C-v1",
  buildId: "HC-SILT-DEV03C",
  sourceCommit: "e776bcd513e283f6f80bf2c07322e9253b4907b5"
};
const CONTRACT_PATH = "docs/planning/dev-03d/CURRENT-SILT-FLOW-QUALIFICATION-CONTRACT.json";
const HISTORICAL_PATH = "public/data/build/hc031w1StabilizedAimLocalContactContract.json";
const INPUT_PATH = "src/input/InputSystem.js";
const TARGETING_PATH = "src/targeting/TargetingSystem.js";

function withTemporaryRoot(run) {
  const root = mkdtempSync(join(tmpdir(), "blob-current-silt-contract-"));
  try {
    run(root);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

function copyRequiredFiles(root, includeInput = false) {
  for (const relativePath of [CONTRACT_PATH, HISTORICAL_PATH, ...(includeInput ? [INPUT_PATH] : [])]) {
    const target = join(root, relativePath);
    mkdirSync(join(target, ".."), { recursive: true });
    copyFileSync(join(ROOT, relativePath), target);
  }
}

function copyAllPinnedFiles(root) {
  copyRequiredFiles(root);
  const contract = JSON.parse(readFileSync(join(ROOT, CONTRACT_PATH), "utf8"));
  const sourceFiles = [
    ...contract.sourceOwnership,
    ...contract.runtimeDependencies,
    ...contract.regressionFiles
  ];
  for (const { path } of sourceFiles) {
    const target = join(root, path);
    mkdirSync(join(target, ".."), { recursive: true });
    copyFileSync(join(ROOT, path), target);
  }
}

test("accepts only the pinned current contract, build, source, and dependency snapshot", () => {
  const result = validateCurrentSiltFlowContract({ ...SELECTION, root: ROOT });
  assert.equal(result.status, "PASS");
  assert.equal(result.contractId, SELECTION.contractId);
  assert.equal(result.buildId, SELECTION.buildId);
  assert.equal(result.sourceCommit, SELECTION.sourceCommit);
  assert.equal(result.historicalContractRecordPreserved, true);
  assert.ok(result.checkedFiles >= 15);
});

test("rejects unknown, missing, or duplicated explicit contract selections", () => {
  assert.throws(
    () => validateCurrentSiltFlowContract({ ...SELECTION, contractId: "HC-031W1", root: ROOT }),
    /Unknown or unauthorized contract identity/
  );
  assert.throws(
    () => validateCurrentSiltFlowContract({ buildId: SELECTION.buildId, sourceCommit: SELECTION.sourceCommit, root: ROOT }),
    /Unknown or unauthorized contract identity/
  );
  assert.throws(() => parseArguments([]), /Required explicit selection missing: --contract/);
  assert.throws(
    () => parseArguments([
      "--contract", SELECTION.contractId,
      "--contract", SELECTION.contractId,
      "--build-id", SELECTION.buildId,
      "--source-commit", SELECTION.sourceCommit
    ]),
    /Duplicate option: --contract/
  );
});

test("rejects a build identity that does not match the selected contract", () => {
  assert.throws(
    () => validateCurrentSiltFlowContract({ ...SELECTION, buildId: "HC-031W1", root: ROOT }),
    /Build identity mismatch/
  );
});

test("rejects missing and unauthorized source provenance", () => {
  assert.throws(
    () => validateCurrentSiltFlowContract({ contractId: SELECTION.contractId, buildId: SELECTION.buildId, root: ROOT }),
    /Source provenance mismatch/
  );
  assert.throws(
    () => validateCurrentSiltFlowContract({ ...SELECTION, sourceCommit: "2f90256a1047b748bf99f7aec39b70b2ed1aeffe", root: ROOT }),
    /Source provenance mismatch/
  );
});

test("rejects a modified current contract record", () => {
  withTemporaryRoot((root) => {
    copyRequiredFiles(root);
    const path = join(root, CONTRACT_PATH);
    writeFileSync(path, `${readFileSync(path, "utf8")}\n`);
    assert.throws(
      () => validateCurrentSiltFlowContract({ ...SELECTION, root }),
      /Current contract record was modified/
    );
  });
});

test("rejects a modified historical contract record", () => {
  withTemporaryRoot((root) => {
    copyRequiredFiles(root);
    const path = join(root, HISTORICAL_PATH);
    writeFileSync(path, `${readFileSync(path, "utf8")}\n`);
    assert.throws(
      () => validateCurrentSiltFlowContract({ ...SELECTION, root }),
      /Historical contract record was modified/
    );
  });
});

test("rejects a source file that differs from the authorized baseline", () => {
  withTemporaryRoot((root) => {
    copyRequiredFiles(root, true);
    const path = join(root, INPUT_PATH);
    writeFileSync(path, `${readFileSync(path, "utf8")}\n`);
    assert.throws(
      () => validateCurrentSiltFlowContract({ ...SELECTION, root }),
      /Working-tree source mismatch: src\/input\/InputSystem.js/
    );
  });
});

test("rejects a changed transitive runtime dependency", () => {
  withTemporaryRoot((root) => {
    copyAllPinnedFiles(root);
    const path = join(root, TARGETING_PATH);
    writeFileSync(path, `${readFileSync(path, "utf8")}\n`);
    assert.throws(
      () => validateCurrentSiltFlowContract({ ...SELECTION, root }),
      /Working-tree source mismatch: src\/targeting\/TargetingSystem.js/
    );
  });
});

test("rejects unrecognized command-line options", () => {
  assert.throws(
    () => parseArguments(["--contract", SELECTION.contractId, "--unknown", "value"]),
    /Unknown option: --unknown/
  );
});
