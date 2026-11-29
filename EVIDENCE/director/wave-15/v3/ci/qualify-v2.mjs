import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';

const [mode, in05] = process.argv.slice(2);
const baseline = process.env.BLOB_BASELINE_SHA;
const evidenceSha = process.env.BLOB_EVIDENCE_SHA;
const evidencePath = 'EVIDENCE/director/wave-15/v2';
const root = process.cwd();
const out = path.join(root, 'W15_V3_RESULTS');
fs.mkdirSync(out, { recursive: true });
const git = (cwd, ...args) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();
const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const readJson = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const write = (name, value) => fs.writeFileSync(path.join(out, name), JSON.stringify(value, null, 2) + '\n');

assert.equal(process.platform, 'linux');
assert.equal(process.version, 'v24.14.0');
assert.equal(git(root, 'rev-parse', 'HEAD^'), evidenceSha);
git(root, 'diff', '--exit-code', evidenceSha, 'HEAD', '--', evidencePath);
const index = readJson(path.join(root, evidencePath, 'index.json'));
assert.equal(index.baseline, baseline);
assert.equal(index.documents.length, 27);
for (const item of index.documents) {
  const data = fs.readFileSync(path.join(root, evidencePath, item.name));
  assert.equal(data.length, item.bytes, item.name);
  assert.equal(digest(data), item.sha256, item.name);
}
const manifest = readJson(path.join(root, evidencePath, 'lab-manifest.json'));
const pins = { platform: process.platform, node: process.version, runnerImage: process.env.ImageOS ?? null,
  imageVersion: process.env.ImageVersion ?? null, kernel: os.release(),
  authority: evidenceSha, baseline, workflowRevision: git(root, 'rev-parse', 'HEAD'), verifiedV2Files: 28 };
write('pins.json', pins);

function run(args, log) {
  const result = spawnSync(process.execPath, args, { cwd: root, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
  fs.writeFileSync(path.join(out, log), (result.stdout ?? '') + (result.stderr ?? '') + (result.error?.message ?? ''));
  assert.equal(result.status, 0, log);
  return result.stdout;
}

if (mode === 'deterministic') {
  const suites = manifest.map(item => {
    const files = item.files.map(row => {
      const file = path.join(evidencePath, row.publishedPath);
      assert.equal(digest(fs.readFileSync(file)), row.sha256, file);
      return file;
    });
    const tap = run(['--test', '--test-reporter=tap', ...files.filter(file => file.endsWith('.test.mjs'))], item.name + '.tap');
    const passed = Number(/^# pass (\d+)$/m.exec(tap)?.[1]);
    assert.equal(passed, item.count, item.name);
    assert.match(tap, /^# fail 0$/m);
    return { name: item.name, passed, failed: 0 };
  });
  const passed = suites.reduce((n, item) => n + item.passed, 0);
  assert.equal(passed, 25);
  const report = { verdict: 'PASS', ...pins, suites, passed };
  write('deterministic.json', report);
  console.log(JSON.stringify(report));
} else if (mode === 'browser') {
  assert.equal(git(in05, 'rev-parse', 'HEAD'), baseline);
  assert.equal(git(in05, 'status', '--porcelain=v1', '-uall'), '');
  const cv = manifest.find(item => item.name === 'cx02');
  assert.equal(cv.files.length, 2);
  for (const row of cv.files) {
    const dest = path.join(in05, row.checkoutPath);
    assert.ok(!fs.existsSync(dest), dest);
    const bytes = fs.readFileSync(path.join(evidencePath, row.publishedPath));
    assert.equal(digest(bytes), row.sha256);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, bytes, { flag: 'wx' });
  }
  const require = createRequire(path.join(in05, 'BLOB_BOT_SERIES1/package.json'));
  const { chromium } = require('playwright');
  const playwright = require('playwright/package.json').version;
  assert.equal(playwright, '1.62.1');
  const browser = await chromium.launch({ headless: true, args: JSON.parse(process.env.BLOB_BOT_CHROMIUM_ARGS) });
  let renderer;
  try {
    assert.equal(browser.version(), '151.0.7922.34');
    const page = await browser.newPage();
    renderer = await page.evaluate(() => {
      const ctx = document.createElement('canvas').getContext('webgl2');
      const info = ctx?.getExtension('WEBGL_debug_renderer_info');
      return info ? ctx.getParameter(info.UNMASKED_RENDERER_WEBGL) : null;
    });
  } finally { await browser.close(); }
  write('chromium-pins.json', { ...pins, playwright, chromium: '151.0.7922.34', renderer,
    chromiumRevision: '1234', args: JSON.parse(process.env.BLOB_BOT_CHROMIUM_ARGS) });
  const fixture = path.join(evidencePath, 'lab');
  const derived = path.join(process.env.RUNNER_TEMP, 'w15v3-derived-cx02.mjs');
  run([path.join(fixture, 'derive-cx02-replay.mjs'), path.join(fixture, 'CX01-baseline.mjs'), derived], 'cx02-derive.log');
  const traceDir = path.join(out, 'cx02-native');
  run([derived, in05, traceDir], 'cx02-replay.log');
  const trace = readJson(path.join(traceDir, 'summary.json'));
  assert.equal(trace.verdict, 'OBSERVED');
  assert.equal(trace.source, baseline);
  assert.equal(trace.cases.length, 4);
  for (const item of trace.cases) assert.equal(item.trace.length, 120, item.profile);
  const correction = trace.cases.find(item => item.profile === 'outward-correct-release');
  const first = correction.trace.findIndex(row => row.flow.reason === 'align_core');
  assert.ok(first > 0, 'Expected the staged correction to cross the native alignment threshold');
  assert.ok(correction.trace[first - 1].flow.effect?.acceptedCurrent01 > 0);
  assert.ok(correction.trace[first - 1].observation.alignment >= .42);
  assert.ok(correction.trace[first].observation.alignment < .42);
  assert.equal(correction.trace[first].flow.effect, null);
  const native = trace.cases.find(item => item.profile === 'matched-native');
  const lock = trace.cases.find(item => item.profile === 'matched-lock');
  const positive = item => item.trace.filter(row => row.flow.effect?.acceptedCurrent01 > 0).length;
  const suppressed = lock.trace.filter(row => row.observation.raw > 0 && row.observation.decision?.demand === 0);
  const currentOrDebit = suppressed.filter(row => row.flow.effect?.acceptedCurrent01 > 0 || row.settlement?.actualDebit > 0);
  assert.ok(suppressed.length > 0);
  assert.equal(currentOrDebit.length, 0);
  assert.ok(positive(native) > 0 && positive(lock) > 0);
  assert.equal(git(in05, 'diff', '--name-only', 'HEAD'), '');
  const report = { verdict: 'PASS', ...pins, chromium: trace.chromium, renderer,
    samples: trace.cases.reduce((sum, item) => sum + item.trace.length, 0),
    firstAlignmentLossStep: first + 1, alignmentBefore: correction.trace[first - 1].observation.alignment,
    alignmentAfter: correction.trace[first].observation.alignment, nativePositive: positive(native),
    optInPositive: positive(lock), suppressed: suppressed.length, acceptedOrDebitedDuringSuppression: currentOrDebit.length,
    maxPositionDelta: Math.max(...lock.trace.map((row, i) =>
      Math.hypot(...row.pose.map((value, axis) => value - native.trace[i].pose[axis])))) };
  write('browser.json', report);
  console.log(JSON.stringify(report));
} else {
  throw new Error('Expected deterministic or browser mode');
}
