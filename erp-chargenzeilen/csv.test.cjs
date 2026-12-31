const {test} = require('node:test');
const assert = require('node:assert/strict');
const {parse} = require('./csv.js');
const {check} = require('./model.js');
const header = 'kind;id;batch;grams;transferRow';
const sample = header + '\ntransfer;T-1;LOT-A;6000;\nmanufacture;M-1;LOT-A;6000;T-1\n';
test('CSV feeds the existing check', () => assert.equal(check(parse(sample)).consistent, true));
test('BOM, CRLF and quoted fields', () => {
  assert.deepEqual(parse('\uFEFF' + sample.replaceAll('\n', '\r\n').replace('LOT-A', '"LOT-A"')), parse(sample));
});
test('missing reference remains unresolved', () =>
  assert.equal(check(parse(sample.replace('6000;T-1', '6000;'))).consistent, false));
test('wrong batch remains unresolved', () =>
  assert.equal(check(parse(sample.replace('M-1;LOT-A', 'M-1;LOT-B'))).consistent, false));
test('invalid headers, quantities, quoting and kinds fail closed', () => {
  for (const value of ['x;y', sample.replace('6000', '-1'), sample.replace('6000', '6.5'),
    sample.replace('transfer;', 'other;'), sample.replace('LOT-A', '"LOT-A'),
    sample.replace('6000;', '6000;T-2;')]) assert.throws(() => parse(value));
});
test('oversize and excessive rows fail', () => {
  assert.throws(() => parse('x'.repeat(262145)));
  assert.throws(() => parse(header + '\n' + 'transfer;T;B;1;\n'.repeat(1001)));
});
test('quoted delimiters and escaped quotes are parsed without evaluation', () => {
  const parsed = parse(header + '\ntransfer;"T;1";"LOT""A";1;');
  assert.equal(parsed.transfer[0].id, 'T;1');
  assert.equal(parsed.transfer[0].batch, 'LOT"A');
  assert.throws(() => check(parsed));
});
