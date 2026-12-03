import { execFileSync, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const CONTRACT_PATH = "docs/planning/dev-03d/CURRENT-SILT-FLOW-QUALIFICATION-CONTRACT.json";
const CONTRACT_SHA256 = "f8e1a1ed2f7b7f0cf11b6d5edd005ec848b3f77fc6d2ed9ffd6251fd0854ee43";
const CONTRACT_ID = "CURRENT-SILT-FLOW-DEV03C-v1";
const BUILD_ID = "HC-SILT-DEV03C";
const SOURCE_COMMIT = "e776bcd513e283f6f80bf2c07322e9253b4907b5";

function sha256(bytes) {
  return createHash("sha256").update(bytes).digest("hex");
}

function normalizedBytes(bytes) {
  return Buffer.from(bytes.toString("utf8").replace(/\r\n/g, "\n"));
}

function assertEqual(actual, expected, label) {
  if (actual !== expected) {
    throw new Error(`${label}: expected ${expected}, received ${actual}`);
  }
}

function gitShow(root, commit, path) {
  return execFileSync("git", ["-C", root, "show", `${commit}:${path}`]);
}

function assertAncestor(root, ancestor, descendant, label) {
  const result = spawnSync("git", ["-C", root, "merge-base", "--is-ancestor", ancestor, descendant], {
    encoding: "utf8"
  });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`${label}: ${ancestor} is not an ancestor of ${descendant}`);
}

export function parseArguments(args) {
  const values = new Map();
  for (let index = 0; index < args.length; index += 1) {
    const option = args[index];
    if (!["--contract", "--build-id", "--source-commit", "--root"].includes(option)) {
      throw new Error(`Unknown option: ${option}`);
    }
    if (values.has(option)) throw new Error(`Duplicate option: ${option}`);
    const value = args[index + 1];
    if (!value || value.startsWith("--")) throw new Error(`Missing value for ${option}`);
    values.set(option, value);
    index += 1;
  }

  for (const option of ["--contract", "--build-id", "--source-commit"]) {
    if (!values.has(option)) throw new Error(`Required explicit selection missing: ${option}`);
  }

  return {
    contractId: values.get("--contract"),
    buildId: values.get("--build-id"),
    sourceCommit: values.get("--source-commit"),
    root: resolve(values.get("--root") ?? process.cwd())
  };
}

export function validateCurrentSiltFlowContract(selection) {
  if (!selection || typeof selection !== "object") throw new Error("An explicit contract selection is required");
  assertEqual(selection.contractId, CONTRACT_ID, "Unknown or unauthorized contract identity");
  assertEqual(selection.buildId, BUILD_ID, "Build identity mismatch");
  assertEqual(selection.sourceCommit, SOURCE_COMMIT, "Source provenance mismatch");

  const root = resolve(selection.root ?? ROOT);
  const contractBytes = readFileSync(join(root, CONTRACT_PATH));
  assertEqual(sha256(normalizedBytes(contractBytes)), CONTRACT_SHA256, "Current contract record was modified");
  const contract = JSON.parse(contractBytes.toString("utf8"));
  assertEqual(contract.contractId, CONTRACT_ID, "Contract record identity mismatch");
  assertEqual(contract.buildId, BUILD_ID, "Contract record build mismatch");
  assertEqual(contract.authorizedSource.commit, SOURCE_COMMIT, "Contract source reference mismatch");
  assertEqual(
    contract.authorizedSource.requiredAncestor,
    "2f90256a1047b748bf99f7aec39b70b2ed1aeffe",
    "Required Silt-flow source reference mismatch"
  );

  const historical = contract.historicalContract;
  const historicalBytes = readFileSync(join(root, historical.path));
  assertEqual(sha256(normalizedBytes(historicalBytes)), historical.contentSha256, "Historical contract record was modified");
  assertEqual(historical.buildId, "HC-031W1", "Historical build identity mismatch");

  const sourceFiles = [
    ...contract.sourceOwnership,
    ...contract.runtimeDependencies,
    ...contract.regressionFiles
  ];
  const seenPaths = new Set();
  for (const source of sourceFiles) {
    if (seenPaths.has(source.path)) throw new Error(`Ambiguous duplicate source path: ${source.path}`);
    seenPaths.add(source.path);
    const diskBytes = readFileSync(join(root, source.path));
    assertEqual(sha256(normalizedBytes(diskBytes)), source.normalizedSha256, `Working-tree source mismatch: ${source.path}`);
  }

  assertEqual(
    sha256(gitShow(root, SOURCE_COMMIT, historical.path)),
    historical.contentSha256,
    "Historical contract source object mismatch"
  );
  assertEqual(
    sha256(gitShow(root, historical.sourceCommit, "src/input/InputSystem.js")),
    historical.preservedHistoricalInputSystemSha256,
    "Historical InputSystem source object mismatch"
  );
  assertEqual(
    sha256(gitShow(root, contract.authorizedSource.wc01Overlay.commit, "src/input/InputSystem.js")),
    contract.authorizedSource.wc01Overlay.capturedInputSystemSha256,
    "Recorded WC01 overlay source object mismatch"
  );
  for (const source of sourceFiles) {
    assertEqual(sha256(gitShow(root, SOURCE_COMMIT, source.path)), source.contentSha256, `Authorized source object mismatch: ${source.path}`);
  }

  const head = execFileSync("git", ["-C", root, "rev-parse", "HEAD"], { encoding: "utf8" }).trim();
  assertAncestor(root, historical.sourceCommit, SOURCE_COMMIT, "Historical baseline ancestry mismatch");
  assertAncestor(root, contract.authorizedSource.requiredAncestor, SOURCE_COMMIT, "Required Silt-flow source ancestry mismatch");
  assertAncestor(root, contract.authorizedSource.wc01Overlay.commit, SOURCE_COMMIT, "Recorded WC01 ancestry mismatch");
  assertAncestor(root, SOURCE_COMMIT, head, "Candidate HEAD does not descend from the authorized source");

  return {
    status: "PASS",
    contractId: CONTRACT_ID,
    buildId: BUILD_ID,
    sourceCommit: SOURCE_COMMIT,
    candidateHead: head,
    checkedFiles: sourceFiles.length + 1,
    historicalContractRecordPreserved: true
  };
}

function run() {
  const result = validateCurrentSiltFlowContract(parseArguments(process.argv.slice(2)));
  console.log(JSON.stringify(result, null, 2));
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  run();
}
