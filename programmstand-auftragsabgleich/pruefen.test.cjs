'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { check } = require('./pruefen.cjs');
const example = require('./beispiel.json');
const order = example.orders[0];
const report = example.reports[0];

test('example distinguishes match, difference, ambiguity and missing data', () => {
  assert.deepEqual(check(example.orders, example.reports).map(x => x.status),
    ['matches', 'different', 'ambiguous_reference', 'no_approved_reference', 'incomplete']);
});
test('identical references do not introduce ambiguity', () => {
  assert.equal(check([order, order], [report])[0].status, 'matches');
});
test('machine and order must both match', () => {
  assert.equal(check([order], [{ ...report, machineId: 'M2' }])[0].status, 'no_approved_reference');
  assert.equal(check([order], [{ ...report, orderId: 'A9' }])[0].status, 'no_approved_reference');
});
test('revision is an exact string including leading zeros', () => {
  assert.equal(check([order], [{ ...report, revision: '3' }])[0].status, 'different');
});
test('unapproved references are ignored', () => {
  assert.equal(check([{ ...order, approved: false }], [report])[0].status, 'no_approved_reference');
});
test('incomplete approved reference cannot be hidden by a complete one', () => {
  assert.equal(check([order, { ...order, revision: '' }], [report])[0].status, 'incomplete_reference');
});
test('invalid input collections are rejected', () => {
  assert.throws(() => check(null, []), TypeError);
});
