'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const {pruefen} = require('./pruefung.cjs');
const s = (ms, stand, ueberlaeufe, periode = 'DEMO-P1') => ({ms, stand, ueberlaeufe, periode});
const run = samples => pruefen({modulus:1000, samples});
test('Überlauf nur mit expliziter Anzahl berechnen', () => {
  assert.deepEqual(run([s(0,990,null),s(1,7,1),s(2,10,2)]).map(x => x.delta), [undefined,17,2003]);
});
test('Fehlender Nachweis und Rückgang bleiben offen', () => {
  assert.deepEqual(run([s(0,990,null),s(1,7,null),s(2,4,0)]).map(x => x.status),
    ['BASIS','UEBERLAUF_UNBEKANNT','WIDERSPRUCH']);
});
test('Neue Periode setzt nur Basis', () => {
  assert.equal(run([s(0,800,null),s(1,3,1,'DEMO-P2')])[1].status, 'NEUE_PERIODE');
});
test('Ungültige Proben und Zeiten werden abgewiesen', () => {
  for (const samples of [[s(0,1000,null)],[s(0,1,-1)],[s(1,1,null),s(1,2,0)]]) {
    assert.throws(() => run(samples));
  }
});
test('Unsichere Ganzzahlergebnisse werden nicht ausgegeben', () => {
  assert.equal(run([s(0,0,null),s(1,0,Number.MAX_SAFE_INTEGER)])[1].status, 'ZAHLBEREICH_UEBERSCHRITTEN');
});
