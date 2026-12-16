import test from 'node:test';
import assert from 'node:assert/strict';
import { selectBom } from './auswahl.mjs';

const boms = [
  { id: 'DEMO-P0', item: 'DEMO-A', usage: 'production', released: true, default: true },
  { id: 'DEMO-P1', item: 'DEMO-A', usage: 'production', released: true, from: '2027-03-01', to: '2027-03-31' },
  { id: 'DEMO-PLAN', item: 'DEMO-A', usage: 'planning', released: true, default: true },
  { id: 'DEMO-DRAFT', item: 'DEMO-A', usage: 'production', released: false, from: '2027-03-01' },
];
const choose = (date, usage = 'production', rows = boms) => selectBom(rows, { item: 'DEMO-A', usage, date });
test('inclusive date boundaries and undated fallback', () => {
  assert.equal(choose('2027-02-28').id, 'DEMO-P0');
  assert.equal(choose('2027-03-01').id, 'DEMO-P1');
  assert.equal(choose('2027-03-31').id, 'DEMO-P1');
  assert.equal(choose('2027-04-01').id, 'DEMO-P0');
});
test('usage and release are isolated', () => {
  assert.equal(choose('2027-03-01', 'planning').id, 'DEMO-PLAN');
  assert.equal(choose('2027-03-01', 'costing').status, 'missing');
});
test('overlap is not silently resolved', () => {
  const rows = [...boms, { id: 'DEMO-P2', item: 'DEMO-A', usage: 'production', released: true, from: '2027-03-15' }];
  assert.equal(choose('2027-03-20', 'production', rows).status, 'ambiguous');
});
test('invalid dates and ranges are rejected', () => {
  assert.throws(() => choose('2027-02-30'));
  assert.throws(() => choose('2027-03-01', 'production', [{ id: 'bad', item: 'DEMO-A', usage: 'production', released: true, from: '2027-04-01', to: '2027-03-01' }]));
});
