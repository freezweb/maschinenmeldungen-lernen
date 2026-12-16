import test from 'node:test';
import assert from 'node:assert/strict';
import { preview } from './varianten.mjs';

const template = { id: 'B-1', rows: [
  { id: 'fabric', item: 'fabric-blue', unit: 'm', qty: '1.2',
    rules: [{ when: { colour: 'red' }, item: 'fabric-red' },
      { when: { size: 'L' }, qty: '1.8' }] },
  { id: 'zip', item: 'zip', unit: 'pcs', qty: '1', when: { size: 'L' } }
] };
const variant = (colour, size) => ({ id: 'V', attributes: { colour, size } });

test('attribute-specific component and exact quantity', () => {
  const result = preview(template, [variant('red', 'S')])[0];
  assert.deepEqual(result.rows, [{ id: 'fabric', item: 'fabric-red', unit: 'm', qty: '1.200' }]);
  assert.equal(result.changes[0].type, 'added');
});
test('ambiguous rules require explicit resolution', () => {
  assert.throws(() => preview(template, [variant('red', 'L')]), /Ambiguous/);
});
test('missing attributes are not silently treated as a mismatch', () => {
  assert.throws(() => preview(template, [{ id: 'V', attributes: { colour: 'blue' } }]), /Missing attribute/);
});
test('unchanged regeneration and removal are visible', () => {
  const first = preview(template, [variant('blue', 'L')])[0];
  const repeat = preview(template, [variant('blue', 'L')], { V: first.rows })[0];
  assert.deepEqual(repeat.changes, []);
  const smaller = preview(template, [variant('blue', 'S')], { V: first.rows })[0];
  assert.deepEqual(smaller.changes.map(x => x.type), ['changed', 'removed']);
});
test('invalid quantities and duplicate identifiers are rejected', () => {
  assert.throws(() => preview({ id: 'B', rows: [{ id: 'r', item: 'x', unit: 'm', qty: '0' }] },
    [variant('blue', 'S')]), /positive/);
  assert.throws(() => preview(template, [variant('blue', 'S'), variant('blue', 'S')]), /Duplicate/);
});
