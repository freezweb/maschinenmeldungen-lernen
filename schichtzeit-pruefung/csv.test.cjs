const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { parse } = require('./csv.js');
const { review } = require('./core.js');

test('sample matches JSON and preserves ambiguous times', () => {
  const rows = parse(fs.readFileSync(__dirname + '/demo.csv', 'utf8'));
  const json = require('./demo.json');
  assert.deepEqual(rows.map(r => ({...r, offset:r.offset || undefined})),
    json.map(r => ({...r, offset:r.offset || undefined})));
  assert.deepEqual(review(rows).map(r => r.time_review.status),
    ['resolved', 'resolved', 'ambiguous', 'nonexistent']);
});
test('BOM, CRLF, quoted separators, quotes and multiline values', () => {
  assert.deepEqual(parse('\uFEFFlocal_time;order\r\n2026-01-01T12:00:00;"A;""B""\nC"\r\n'),
    [{local_time:'2026-01-01T12:00:00',order:'A;"B"\nC'}]);
});
test('reject invalid headers, row widths and quoting', () => {
  for (const csv of ['order\nA', 'local_time;local_time\na;b', 'local_time;unknown\na;b',
    'local_time;order\na', 'local_time\n"a', 'local_time\n"a"b', 'local_time\na"b'])
    assert.throws(() => parse(csv));
});
test('reject excessive input and rows', () => {
  assert.throws(() => parse('x'.repeat(1000001)));
  assert.throws(() => parse('local_time\n' + 'x\n'.repeat(1001)));
});
