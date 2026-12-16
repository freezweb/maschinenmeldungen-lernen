'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const {pruefen} = require('./pruefung.cjs');
const demo = () => structuredClone(require('./demo.json'));

test('Mehrere Eingangslose, zwei Ausgänge und identische Wiederholung', () => {
  const r = pruefen(demo());
  assert.equal(r.accepted.length, 2);
  assert.equal(r.duplicates[0].ignored, 1);
  assert.equal(r.held.length, 0);
  assert.deepEqual(r.accepted[0].inputs.map(i => i.lot), ['IN-1','IN-2']);
});
test('Abweichender Inhalt unter derselben Ereignis-ID sperrt beide Fassungen', () => {
  const d = demo(); d.reports[1].outputG++;
  const r = pruefen(d);
  assert.equal(r.accepted.length, 1);
  assert.ok(r.held[0].reasons.includes('Widersprüchliche Ereignis-ID'));
});
test('Ohne bestätigten Auftragsstand keine Freigabe der Vorschau', () => {
  const d = demo(); d.orders[0].receipt = null;
  assert.equal(pruefen(d).accepted.length, 0);
  d.orders[0].receipt = {revision:2,machine:'M-1'}; d.orders[0].released = false;
  assert.equal(pruefen(d).accepted.length, 0);
});
test('Überverbrauch stellt alle betroffenen Meldungen zurück', () => {
  const d = demo(); d.stock[0].availableG = 10000;
  const r = pruefen(d);
  assert.equal(r.accepted.length, 0);
  assert.ok(r.held.every(h => h.reasons.some(s => s.includes('über verfügbarer Menge'))));
});
test('Auftragsmenge und doppelt zugeordnete Ausgangslose prüfen', () => {
  const d = demo(); d.orders[0].targetG = 15000;
  assert.equal(pruefen(d).accepted.length, 0);
  d.orders[0].targetG = 20000; d.reports[2].outputLot = 'OUT-1';
  assert.equal(pruefen(d).accepted.length, 0);
});
test('Fehlende Bilanz, unbekanntes Los und falsche Revision bleiben offen', () => {
  const d = demo(); d.reports[0].scrapG = 0; d.reports[1].scrapG = 0;
  d.reports[2].inputs[0].lot = 'UNBEKANNT';
  assert.equal(pruefen(d).accepted.length, 0);
  const e = demo(); e.reports.forEach(r => r.revision = 1);
  assert.equal(pruefen(e).accepted.length, 0);
});
test('Ungültige Stammdaten verhindern die Prüfung', () => {
  const d = demo(); d.stock.push(d.stock[0]);
  assert.throws(() => pruefen(d));
});
