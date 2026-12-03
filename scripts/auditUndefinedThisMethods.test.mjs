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
  return auditFixtureFiles({
    "InjectedSystem.js": classSource,
    "runtime.js": runtimeSource
  });
}

function auditFixtureFiles(files) {
  const directory = mkdtempSync(join(tmpdir(), "blob-undefined-method-audit-"));
  const sourceDirectory = join(directory, "src");
  mkdirSync(sourceDirectory, { recursive: true });
  for (const [path, source] of Object.entries(files)) {
    const target = join(sourceDirectory, path);
    mkdirSync(join(target, ".."), { recursive: true });
    writeFileSync(target, source);
  }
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

test("rejects a constructor callback overwritten with a non-callable value", () => {
  const classSource = injectedClass.replace(
    "this.callback = callback;",
    "this.callback = callback;\n    this.callback = false;"
  );
  const findings = auditFixture("new InjectedSystem({ callback: () => true });", classSource);
  assert.deepEqual(missingCalls(findings), ["callback"]);
});

test("rejects conditional constructor callback assignment", () => {
  const classSource = injectedClass.replace(
    "this.callback = callback;",
    "if (enabled) this.callback = callback;"
  );
  const findings = auditFixture("new InjectedSystem({ callback: () => true });", classSource);
  assert.deepEqual(missingCalls(findings), ["callback"]);
});

test("rejects a constructor that never assigns the injected callback", () => {
  const classSource = injectedClass.replace("this.callback = callback;", "");
  const findings = auditFixture("new InjectedSystem({ callback: () => true });", classSource);
  assert.deepEqual(missingCalls(findings), ["callback"]);
});

test("rejects a callback expression that can resolve to a non-callable value", () => {
  const classSource = injectedClass.replace("this.callback = callback;", "this.callback = callback || false;");
  const findings = auditFixture("new InjectedSystem({ callback: () => true });", classSource);
  assert.deepEqual(missingCalls(findings), ["callback"]);
});

test("rejects object spreads that may override a callable callback", () => {
  const findings = auditFixture("new InjectedSystem({ callback: () => true, ...overrides });");
  assert.deepEqual(missingCalls(findings), ["callback"]);
});

test("uses the last duplicate callback property and rejects a non-callable override", () => {
  const findings = auditFixture(
    "new InjectedSystem({ callback: () => true, callback: false });"
  );
  assert.deepEqual(missingCalls(findings), ["callback"]);
});

test("recognizes aliased constructor parameters, class construction sites, and callable bindings", () => {
  const classSource = injectedClass
    .replace("constructor({ callback })", "constructor({ callback: onReady })")
    .replace("this.callback = callback;", "this.callback = onReady;");
  const findings = auditFixture(`
    const ConstructedSystem = InjectedSystem;
    const ready = () => true;
    new ConstructedSystem({ callback: ready });
  `, classSource);
  assert.deepEqual(missingCalls(findings), []);
});

test("does not confuse a differently named destructured constructor property with the callback", () => {
  const classSource = injectedClass
    .replace("constructor({ callback })", "constructor({ unrelated: onReady })")
    .replace("this.callback = callback;", "this.callback = onReady;");
  const findings = auditFixture("new InjectedSystem({ callback: () => true });", classSource);
  assert.deepEqual(missingCalls(findings), ["callback"]);
});

test("does not borrow a same-named method from another class", () => {
  const findings = auditFixtureFiles({
    "caller.js": `
      class Caller {
        update() {
          this.helper();
        }
      }
    `,
    "other.js": `
      class Other {
        helper() {}
      }
    `
  });
  assert.deepEqual(missingCalls(findings), ["helper"]);
});

test("keeps callback findings when same-named classes make construction ownership ambiguous", () => {
  const findings = auditFixtureFiles({
    "first.js": injectedClass,
    "second.js": injectedClass,
    "runtime.js": "new InjectedSystem({ callback: () => true });"
  });
  assert.deepEqual(missingCalls(findings), ["callback", "callback"]);
});
