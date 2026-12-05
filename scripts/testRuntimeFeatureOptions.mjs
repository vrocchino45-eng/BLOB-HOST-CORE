import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readRuntimeFeatureOptions } from '../src/core/RuntimeFeatureOptions.js';

test('ordinary startup enables Near/Far framing and CoreFlow without enabling B3 resistance', () => {
  assert.deepEqual(readRuntimeFeatureOptions(''), {
    flowExperiment: true,
    nearWorldExperiment: true,
    siltResistanceExperiment: false
  });
});

test('explicit query opt-outs preserve the experimental comparison path', () => {
  assert.deepEqual(readRuntimeFeatureOptions('?flow=0&nearWorld=0&b3=1'), {
    flowExperiment: false,
    nearWorldExperiment: false,
    siltResistanceExperiment: true
  });
});
