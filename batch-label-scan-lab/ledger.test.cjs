const test = require('node:test');
const assert = require('node:assert/strict');
const L = require('./ledger.js');

test('split labels reconcile to the expected lot quantities', () => {
  let r = [];
  for (const [id, q] of [['A01', 60], ['A02', 40], ['B01', 25]]) r = L.add(r, id, q).records;
  assert.deepEqual(L.totals(r), {
    'LOT-A': { actual: 100, target: 100, remaining: 0 },
    'LOT-B': { actual: 25, target: 25, remaining: 0 }
  });
  assert.equal(L.csv(r).split('\n').length, 5);
});
test('repeated scans cannot inflate the total', () => {
  const r = L.add([], ' a01 ', 60).records;
  assert.equal(L.add(r, 'A01', 60).error, 'Label already scanned');
  assert.equal(L.totals(r)['LOT-A'].remaining, 40);
});
test('unknown, mismatched and invalid quantities leave the ledger unchanged', () => {
  const r = [];
  for (const [id, q] of [['X99', 1], ['A01', 59], ['A01', 0], ['A01', NaN], ['A01', 60.5]])
    assert.ok(L.add(r, id, q).error);
  assert.deepEqual(r, []);
});
test('a different label from the same lot is accepted', () => {
  const r = L.add([], 'A01', 60).records;
  assert.equal(L.add(r, 'A02', 40).records.length, 2);
  assert.equal(r.length, 1);
});

test('CSV round trip validates all rows atomically', () => {
  const rows=L.add(L.add([], 'A01', 60).records, 'A02', 40).records;
  assert.deepEqual(L.restoreCsv(L.csv(rows)).records,rows);
  assert.deepEqual(L.restoreCsv('\uFEFF'+L.csv(rows).replace(/\n/g,'\r\n')).records,rows);
  for(const bad of ['label_id,lot,quantity\nA01,LOT-A,60\nA01,LOT-A,60',
    'label_id,lot,quantity\nA01,LOT-B,60','label_id,lot,quantity\nA01,LOT-A,59',
    'label_id,lot,quantity\nA01,LOT-A,=60','x'.repeat(4097)]) assert.ok(L.restoreCsv(bad).error);
});
