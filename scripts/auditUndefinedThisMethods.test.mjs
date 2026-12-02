import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { auditDirectory } from "./auditUndefinedThisMethods.mjs";

const injectedClass = `
export class InjectedSystem {
  constructor({ callback }) {
    this.callback = callback;
  }

  update() {
    this.callback();
  }
}
`;

function auditFixture(runtimeSource, classSource = injectedClass) {
  const directory = mkdtempSync(join(tmpdir(), "blob-undefined-method-audit-"));
  const sourceDirectory = join(directory, "src");
  mkdirSync(sourceDirectory);
  writeFileSync(join(sourceDirectory, "InjectedSystem.js"), classSource);
  writeFileSync(join(sourceDirectory, "runtime.js"), runtimeSource);
  try {
    return auditDirectory(sourceDirectory);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}

function missingCalls(findings) {
  return findings.flatMap(({ missing }) => missing).sort();
}

test("recognizes an injected callback only when its construction value is callable", () => {
  const findings = auditFixture("new InjectedSystem({ callback: () => true });");
  assert.deepEqual(missingCalls(findings), []);
});

test("reports a callback omitted at a construction site", () => {
  const findings = auditFixture("new InjectedSystem({});");
  assert.deepEqual(missingCalls(findings), ["callback"]);
});

test("reports a callback supplied as a non-callable value", () => {
  const findings = auditFixture("new InjectedSystem({ callback: false });");
  assert.deepEqual(missingCalls(findings), ["callback"]);
});

test("does not accept an arrow function nested in a non-callable expression", () => {
  const findings = auditFixture("new InjectedSystem({ callback: true ? () => true : false });");
  assert.deepEqual(missingCalls(findings), ["callback"]);
});

test("requires callable evidence at every construction site", () => {
  const findings = auditFixture(`
    new InjectedSystem({ callback: () => true });
    new InjectedSystem({});
  `);
  assert.deepEqual(missingCalls(findings), ["callback"]);
});

test("does not treat unrelated undefined methods as injected callbacks", () => {
  const classSource = injectedClass.replace(
    "    this.callback();",
    "    this.callback();\n    this.unrelatedMethod();"
  );
  const findings = auditFixture("new InjectedSystem({ callback: () => true });", classSource);
  assert.deepEqual(missingCalls(findings), ["unrelatedMethod"]);
});

test("keeps undefined calls in template expressions visible to the audit", () => {
  const classSource = injectedClass.replace(
    "    this.callback();",
    "    this.callback();\n    const label = `${this.unrelatedMethod()}`;"
  );
  const findings = auditFixture("new InjectedSystem({ callback: () => true });", classSource);
  assert.deepEqual(missingCalls(findings), ["unrelatedMethod"]);
});

test("requires assignment from a constructor-injected property", () => {
  const classSource = injectedClass.replace("this.callback = callback;", "this.callback = true;");
  const findings = auditFixture("new InjectedSystem({ callback: () => true });", classSource);
  assert.deepEqual(missingCalls(findings), ["callback"]);
});
