const test = require('node:test');
const assert = require('node:assert/strict');
const { resolve, review } = require('./core.js');
const demo = require('./demo.json');

test('repeated local time has two distinct UTC instants', () => {
  assert.equal(resolve('2026-10-25T02:15:00').status, 'ambiguous');
  assert.equal(resolve('2026-10-25T02:15:00', '+02:00').utc, '2026-10-25T00:15:00.000Z');
  assert.equal(resolve('2026-10-25T02:15:00', '+01:00').utc, '2026-10-25T01:15:00.000Z');
});
test('spring gap and incorrect offset are rejected', () => {
  assert.equal(resolve('2026-03-29T02:15:00').status, 'nonexistent');
  assert.equal(resolve('2026-07-01T12:00:00', '+01:00').status, 'offset_mismatch');
});
test('ordinary dates and invalid calendar dates', () => {
  assert.equal(resolve('2026-01-01T12:00:00').utc, '2026-01-01T11:00:00.000Z');
  for (const value of ['2026-02-30T12:00:00', '2026-01-01', '', null])
    assert.equal(resolve(value).status, 'invalid');
});
test('review preserves original identifiers and unresolved rows', () => {
  const rows = review(demo);
  assert.deepEqual(rows.map(r => r.time_review.status), ['resolved', 'resolved', 'ambiguous', 'nonexistent']);
  assert.equal(rows[2].event_id, 'E-103');
  assert.equal(demo[2].time_review, undefined);
  assert.throws(() => review({}));
});
