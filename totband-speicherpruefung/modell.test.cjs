const test = require('node:test');
const assert = require('node:assert/strict');
const {simulate} = require('./modell.cjs');
const samples = require('./beispiel.json');
test('Rauschen verändert den gefilterten Wert nicht', () => {
  assert.deepEqual(simulate(samples, 1, 5).slice(0, 5).map(x => x.value), [20,20,20,20,22]);
});
test('Rohänderung und gefilterte Änderung bleiben getrennt', () => {
  const row = simulate(samples, 1, 5)[1];
  assert.equal(row.rawChanged, true); assert.equal(row.valueChanged, false); assert.equal(row.reason, '');
});
test('Qualitätswechsel und Intervall bleiben sichtbar', () => {
  const rows = simulate(samples, 1, 3);
  assert.equal(rows[5].reason, 'Qualität'); assert.equal(rows[6].reason, 'Qualität'); assert.equal(rows[7].reason, 'Intervall');
});
test('Grenzwert ist inklusive und Ausgangswert bleibt erhalten', () => {
  assert.equal(simulate([{time:0,raw:20,quality:'good'},{time:1,raw:21,quality:'good'}], 1, 5)[1].value, 20);
});
test('Ungültige Eingaben werden abgewiesen', () => {
  assert.throws(() => simulate(samples,-1,5)); assert.throws(() => simulate(samples,1,0));
  assert.throws(() => simulate([{time:0,raw:NaN,quality:'good'}],1,5));
});
