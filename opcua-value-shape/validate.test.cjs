'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { review } = require('./validate.cjs');
const time = '2026-12-29T08:00:00.000Z';
const now = Date.parse(time);
const base = { type: 'StringArray', quality: 'Good', sourceTime: time, value: [] };
const run = changes => review({ ...base, ...changes }, now, 1000);
test('empty arrays remain distinct from missing and null', () => {
  assert.deepEqual(run({}), { decision: 'candidate', value: [] });
  const missing = { ...base }; delete missing.value;
  assert.equal(review(missing, now, 1000).reason, 'missing_value');
  assert.equal(run({ value: null }).reason, 'expected_array');
});
test('commas in a string element are preserved', () => {
  assert.deepEqual(run({ value: ['A,B'] }).value, ['A,B']);
  assert.equal(run({ value: 'A,B' }).reason, 'expected_array');
});
test('signed 16-bit range and element types are checked', () => {
  assert.deepEqual(run({ type: 'Int16Array', value: [-32768, 32767] }).value, [-32768, 32767]);
  for (const value of [[32768], [1.5], ['2']])
    assert.equal(run({ type: 'Int16Array', value }).reason, 'invalid_element');
  assert.equal(run({ value: [1] }).reason, 'invalid_element');
  assert.equal(run({ type: 'Unknown' }).reason, 'unsupported_type');
});
test('quality and source time gate candidates', () => {
  assert.equal(run({ quality: 'Uncertain' }).reason, 'quality_not_good');
  assert.equal(run({ sourceTime: '2026-12-29T07:59:58.999Z' }).reason, 'stale_source_time');
  assert.equal(run({ sourceTime: '2026-12-29T07:59:59.000Z' }).decision, 'candidate');
  assert.equal(run({ sourceTime: '2026-12-29T08:00:00.001Z' }).reason, 'future_source_time');
  assert.equal(run({ sourceTime: '2026-02-31T08:00:00.000Z' }).reason, 'invalid_source_time');
});
test('invalid clocks and records are rejected', () => {
  assert.throws(() => review(base, now, -1), TypeError);
  assert.equal(review(null, now, 1000).reason, 'invalid_record');
});
