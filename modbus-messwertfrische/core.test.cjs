const { test } = require('node:test');
const assert = require('node:assert/strict');
const { apply, usable, example } = require('./core.js');
test('partial round leaves B stale while shared time advances', () => {
  const s = example();
  assert.equal(s.sharedTime, 3000);
  assert.equal(s.points.B.lastGood, 1000);
  assert.equal(usable(s.points.A, 3000, 1000), true);
  assert.equal(usable(s.points.B, 3000, 1000), false);
});
test('timeout preserves last good and invalidates quality', () => {
  const s = example();
  apply(s, {point:'B', at:3000, quality:'timeout'});
  assert.equal(s.points.B.value, 17);
  assert.equal(s.points.B.lastGood, 1000);
  assert.equal(usable(s.points.B, 3000, 3000), false);
});
test('late result is rejected without changing cache', () => {
  const s = example(), before = JSON.stringify(s);
  assert.throws(() => apply(s, {point:'A', at:1000, quality:'good', value:1}));
  assert.equal(JSON.stringify(s), before);
});
test('invalid input and future timestamps cannot be used', () => {
  const s = example();
  assert.throws(() => apply(s, {point:'A', at:4000, quality:'good', value:NaN}));
  assert.equal(usable(s.points.A, 2000, 1000), false);
  assert.equal(usable(s.points.A, 3000, -1), false);
});
test('recovery refreshes only the recovered point', () => {
  const s = example();
  apply(s, {point:'B', at:3000, quality:'timeout'});
  apply(s, {point:'B', at:4000, quality:'good', value:18});
  assert.equal(usable(s.points.B, 4000, 1000), true);
  assert.equal(s.points.A.lastGood, 3000);
});
