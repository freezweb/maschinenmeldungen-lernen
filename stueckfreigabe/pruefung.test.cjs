const test = require('node:test');
const assert = require('node:assert/strict');
const {pruefe} = require('./pruefung.js');
const demo = require('./demo.json');
const approve = (id, qty, rateCents = 20) => ({id, type:'approve', qty, rateCents});
const correct = (id, approvalId, qty) => ({id, type:'correct', approvalId, qty});
test('Teilfreigaben, Wiederholung und negative Korrektur', () => {
  const r = pruefe(demo);
  assert.equal(r.approvedQty, 95); assert.equal(r.amountCents, 1900);
  assert.deepEqual(r.journal.map(x => x.amountCents), [1200, 800, -100]);
});
test('positive Korrektur behält den ursprünglichen Satz', () => {
  const r = pruefe({reportedQty: 10, events:[approve('a', 3, 17), correct('c','a',5)]});
  assert.equal(r.amountCents, 85); assert.equal(r.journal[1].amountCents, 34);
});
test('wiederholte Korrektur erzeugt keinen weiteren Betrag', () => {
  const c = correct('c','a',2);
  assert.equal(pruefe({reportedQty:5,events:[approve('a',3),c,c]}).journal.length, 2);
});
test('widersprüchliche IDs und unbekannte Freigaben stoppen', () => {
  assert.throws(() => pruefe({reportedQty:5,events:[approve('a',2),approve('a',3)]}));
  assert.throws(() => pruefe({reportedQty:5,events:[correct('c','x',2)]}));
});
test('Mengen und Geldbeträge bleiben ganzzahlig und begrenzt', () => {
  assert.throws(() => pruefe({reportedQty:5,events:[approve('a',6)]}));
  assert.throws(() => pruefe({reportedQty:5,events:[approve('a',1,0.2)]}));
  assert.throws(() => pruefe({reportedQty:5,events:[approve('a',2,Number.MAX_SAFE_INTEGER)]}));
});
test('Korrektur darf den ursprünglichen Satz nicht ändern', () => {
  assert.throws(() => pruefe({reportedQty:5,events:[approve('a',3),{...correct('c','a',2),rateCents:99}]}));
});
