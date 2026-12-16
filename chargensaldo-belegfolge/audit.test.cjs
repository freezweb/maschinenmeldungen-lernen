'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { audit } = require('./audit.cjs');
const example = () => structuredClone(require('./example.json'));

test('separate vouchers at the same time expose the negative balance', () => {
  const result = audit(example());
  assert.equal(result.findings.length, 1);
  assert.equal(result.findings[0].voucher, 'DEMO-OUT');
  assert.equal(result.findings[0].after, -2);
  assert.equal(result.events[1].changes[0].after, 5);
});
test('rows of one voucher are netted within each exact key', () => {
  const data = example();
  data.vouchers = [{ ...data.vouchers[0], rows: [
    ...data.vouchers[0].rows, ...data.vouchers[1].rows
  ] }];
  assert.equal(audit(data).findings.length, 0);
});
test('different batches and warehouses do not offset', () => {
  const data = example();
  data.vouchers[1].rows[0].batch = 'OTHER';
  data.vouchers[1].rows[0].warehouse = 'OTHER';
  assert.equal(audit(data).findings[0].after, -2);
});
test('ambiguous order and duplicate voucher IDs fail', () => {
  const a = example(); a.vouchers[1].order = 1;
  assert.throws(() => audit(a), /Ambiguous/);
  const b = example(); b.vouchers[1].id = b.vouchers[0].id;
  assert.throws(() => audit(b), /duplicate/);
});
test('invalid quantities and dates fail', () => {
  const a = example(); a.vouchers[0].rows[0].qty = 0.1;
  assert.throws(() => audit(a), /quantity/);
  const b = example(); b.vouchers[0].at = '2026-02-31T10:00:00Z';
  assert.throws(() => audit(b), /voucher/);
});
test('input order does not change chronological results', () => {
  const a = example(), b = example(); b.vouchers.reverse();
  assert.deepEqual(audit(a), audit(b));
});
