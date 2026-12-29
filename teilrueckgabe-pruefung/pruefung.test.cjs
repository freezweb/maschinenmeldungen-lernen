'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { review } = require('./pruefung.cjs');
const sample = () => structuredClone(require('./demo.json'));
test('partial returns keep the declared source lot and rate', () => {
  const r = review(sample());
  assert.deepEqual(r.returns.map(x => x.materials[0].grams), [4000, 6000]);
  assert.deepEqual(r.returns.map(x => x.materials[0].lot), ['LOT-A', 'LOT-A']);
  assert.equal(r.returns[0].materials[0].valueCentsNumerator, 40000000);
});
test('separate manufacture retains its own lot', () => {
  const x = sample(); x.returns = [{id:'R-3',manufactureId:'F-2',units:1}];
  assert.equal(review(x).returns[0].materials[0].lot, 'LOT-B');
});
test('rejects cumulative over-return', () => {
  const x = sample(); x.returns.push({id:'R-3',manufactureId:'F-1',units:1});
  assert.throws(() => review(x), /excess_return/);
});
test('rejects ambiguous or missing allocation', () => {
  const x = sample(); x.manufactures[0].uniform = false;
  assert.throws(() => review(x), /invalid_manufacture/);
  const y = sample(); y.manufactures[0].allocations[0].consumptionId = 'MISSING';
  assert.throws(() => review(y), /invalid_allocation/);
});
test('rejects allocation beyond source quantity', () => {
  const x = sample(); x.manufactures[1].allocations[0].consumptionId = 'V-1';
  assert.throws(() => review(x), /overallocated/);
});
test('rejects duplicate return IDs and fractional allocation', () => {
  const x = sample(); x.returns[1].id = 'R-1';
  assert.throws(() => review(x), /invalid_return/);
  const y = sample(); y.manufactures[0].allocations[0].grams = 9999;
  assert.throws(() => review(y), /invalid_allocation/);
});
test('reports unassigned material without inventing a link', () => {
  const x = sample(); x.consumptions[0].grams = 11000;
  assert.deepEqual(review(x).unassigned, [{consumptionId:'V-1',grams:1000}]);
});
