'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { audit } = require('./umpacken.cjs');
const demo = () => structuredClone(require('./demo.json'));

test('before late entry the transfer is covered', () => {
  const result = audit(demo(), '2026-01-05T11:30:00Z');
  assert.equal(result.findings.length, 0);
  assert.equal(result.trace[0].availableBeforeWithdrawal, 10);
  assert.equal(result.balances[0].qty, 10);
});
test('late earlier issue exposes gross shortage despite zero net transfer', () => {
  const result = audit(demo());
  assert.deepEqual(result.findings.map(x => [x.id,x.available,x.requested,x.shortage]),
    [['DEMO-UMPACK',6,10,4]]);
  assert.equal(result.balances[0].qty, 6);
});
test('a reduced transfer is covered', () => {
  const data = demo(); data.events[0].qty = 6;
  assert.equal(audit(data).findings.length, 0);
});
test('different stock keys cannot cover a withdrawal', () => {
  const data = demo();
  data.opening.push({...data.opening[0], batch:'OTHER', qty:100});
  data.events[1].batch = 'OTHER';
  assert.equal(audit(data).findings.length, 0);
  data.events[0].qty = 11;
  assert.equal(audit(data).findings[0].shortage, 1);
});
test('unknown opening, duplicate IDs and ambiguous ordering fail', () => {
  const a = demo(); a.events[0].to = 'UNKNOWN';
  assert.throws(() => audit(a), /Opening/);
  const b = demo(); b.events[1].id = b.events[0].id;
  assert.throws(() => audit(b), /duplicate/);
  const c = demo(); c.events[1].effectiveAt = c.events[0].effectiveAt;
  assert.throws(() => audit(c), /Ambiguous/);
});
test('invalid quantities and dates fail', () => {
  const a = demo(); a.events[0].qty = 0.1;
  assert.throws(() => audit(a), /Invalid/);
  const b = demo(); b.events[0].effectiveAt = '2026-02-31T10:00:00Z';
  assert.throws(() => audit(b), /Invalid/);
});
