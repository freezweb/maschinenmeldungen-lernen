const test = require('node:test');
const assert = require('node:assert/strict');
const { review } = require('./pruefung.cjs');
const demo = require('./demo.json');
const copy = () => structuredClone(demo);
test('explicit split leaves the remainder on the specified order', () => {
  const r = review(copy()); assert.equal(r.unassigned, 0); assert.equal(r.orders[1].remaining, 1000);
});
test('no allocation is inferred from consolidated output', () => {
  const x = copy(); x.allocations = []; const r = review(x);
  assert.equal(r.unassigned, 29000); assert.equal(r.orders[0].remaining, null);
  assert.equal(r.orders[0].availableForPlanning, null); assert.equal(r.status, 'Zuordnung_offen');
});
test('other open reservations reduce new planning capacity', () => {
  const x = copy(); x.orders[1].otherOpenReserved = 500;
  const r = review(x); assert.equal(r.orders[1].remaining, 1000); assert.equal(r.orders[1].availableForPlanning, 500);
});
test('rejects duplicate or unknown allocation', () => {
  const x = copy(); x.allocations.push(x.allocations[0]); assert.throws(() => review(x));
  const y = copy(); y.allocations[0].order = 'unknown'; assert.throws(() => review(y));
});
test('rejects output and order over-allocation', () => {
  const x = copy(); x.actual = 28000; assert.throws(() => review(x));
  const y = copy(); y.orders[1].otherOpenReserved = 1001; assert.throws(() => review(y));
});
test('rejects duplicate order keys and fractional quantities', () => {
  const x = copy(); x.orders.push(x.orders[0]); assert.throws(() => review(x));
  const y = copy(); y.actual = 1.5; assert.throws(() => review(y));
});
