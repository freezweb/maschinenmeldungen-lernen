const test = require('node:test');
const assert = require('node:assert/strict');
const { pruefen } = require('./pruefung.cjs');
const demo = require('./demo.json');

test('Wieder lesbar, Mengen weiterhin ungeprüft', () => {
  assert.deepEqual(pruefen(demo), {
    status: 'lesbar', produktionsmengen: 'nicht_geprueft',
    luecken: [{ letzterLeserfolg: demo[0].zeit, ersterFehler: demo[1].zeit,
      naechsterLeserfolg: demo[3].zeit }]
  });
});
test('Anfangsfehler und offene Lücke', () => {
  const result = pruefen([demo[1], demo[2]]);
  assert.equal(result.status, 'lesefehler');
  assert.equal(result.luecken[0].letzterLeserfolg, null);
  assert.equal(result.luecken[0].naechsterLeserfolg, null);
});
test('mehrere getrennte Lücken', () => {
  const extra = { zeit: '2026-12-01T10:02:00.000Z', art: 'lesefehler' };
  assert.equal(pruefen([...demo, extra]).luecken.length, 2);
});
test('ungültige Reihenfolge und Werte zurückweisen', () => {
  assert.throws(() => pruefen([demo[1], demo[0]]));
  assert.throws(() => pruefen([demo[0], demo[0]]));
  assert.throws(() => pruefen([{ zeit: 'invalid', art: 'leseerfolg' }]));
  assert.throws(() => pruefen([{ zeit: demo[0].zeit, art: 'menge' }]));
});
test('keine Beobachtung ist kein Erfolg', () => {
  assert.deepEqual(pruefen([]), { status: 'unbekannt', luecken: [], produktionsmengen: 'nicht_geprueft' });
});
