const test = require('node:test');
const assert = require('node:assert/strict');
const replay = require('./browser-core.js');
test('Standardfall trennt Wiederholungen und Konflikte', () => {
  const r = replay.compare(40, 14, true, 5);
  assert.equal(r.deliveries, 400);
  assert.deepEqual(r.results.keyed, {booked: 120, conflicts: 40, wrong: 0, error: 0});
  assert.equal(r.results.append.booked, 400);
  assert.ok(r.results.window.wrong > 0);
});
test('Kennungsregel bleibt unabhängig von Verzögerung und Fenster', () => {
  for (const delay of [2, 14, 30]) for (const window of [1, 5, 30]) {
    const r = replay.compare(7, delay, false, window);
    assert.deepEqual(r.results.keyed, {booked: 21, conflicts: 0, wrong: 0, error: 0});
  }
});
test('Fehlende Kennung wird ausgesondert', () => {
  assert.equal(replay.process([{at: 0, order: 'A', key: '', quantity: 2}], 'keyed', 5).conflicts, 1);
});
test('Grenzen werden geprüft', () => {
  assert.throws(() => replay.compare(0, 14, true, 5), RangeError);
  assert.throws(() => replay.compare(41, 14, true, 5), RangeError);
  assert.throws(() => replay.compare(1, 0, true, 5), RangeError);
  assert.throws(() => replay.compare(1, 14, true, 0), RangeError);
});
