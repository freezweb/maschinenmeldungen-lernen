'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {pruefen} = require('./pruefung.cjs');
const row = (folge, stand, auftrag = 'DEMO-A1', periode = 'DEMO-P1', maschine = 'DEMO-M1') =>
  ({maschine, zaehlerperiode:periode, folge, auftrag, stand});
const run = meldungen => pruefen({art:'HYPOTHETISCH', meldungen}).ergebnis;
const status = rows => rows.map(x => x.status);
test('Beispiel mit Wiederholung, Auftragswechsel und neuer Periode', () => {
  const data = JSON.parse(fs.readFileSync(__dirname + '/demo.json', 'utf8'));
  const r = pruefen(data).ergebnis;
  assert.deepEqual(status(r), ['BASIS','DELTA','WIEDERHOLUNG','AUFTRAGSWECHSEL','DELTA','ZAHLER_RUECKGANG','BASIS','DELTA']);
  assert.deepEqual(r.filter(x => x.status === 'DELTA').map(x => x.stueck), [12,5,3]);
});
test('Reihenfolge der Eingabe bestimmt keine Differenz', () => {
  const r = run([row(3,120),row(1,100),row(2,112)]);
  assert.deepEqual(r.map(x => x.stueck ?? null), [8,null,12]);
});
test('Widerspruch sperrt die Periode einschließlich späterer Werte', () => {
  const r = run([row(1,10),row(2,20),row(2,21),row(3,25)]);
  assert.deepEqual(status(r), ['BASIS','WIDERSPRUCH','WIDERSPRUCH','PERIODE_KLAEREN']);
});
test('Rückgang wird nicht als Überlauf oder Neustart berechnet', () => {
  assert.deepEqual(status(run([row(1,99),row(2,2),row(3,7)])), ['BASIS','ZAHLER_RUECKGANG','PERIODE_KLAEREN']);
});
test('Lücke und Auftragswechsel erhalten keine Mengen', () => {
  assert.deepEqual(status(run([row(1,10),row(3,17),row(4,20,'DEMO-A2'),row(5,20,'DEMO-A2')])),
    ['BASIS','FOLGELUECKE','AUFTRAGSWECHSEL','DELTA']);
  assert.equal(run([row(1,10),row(2,10)])[1].stueck,0);
});
test('Maschinen und Perioden werden getrennt', () => {
  assert.deepEqual(status(run([row(1,10),row(1,0,'DEMO-A1','DEMO-P2'),row(2,12),
    row(1,80,'DEMO-A1','DEMO-P1','DEMO-M2')])), ['BASIS','BASIS','DELTA','BASIS']);
});
test('Exakte Wiederholung wird nur einmal bewertet', () => {
  assert.deepEqual(status(run([row(1,5),row(2,8),row(2,8)])), ['BASIS','DELTA','WIEDERHOLUNG']);
});
test('Ungültige Eingaben werden vollständig verworfen', () => {
  for (const bad of [row(1,-1),row(1,1.5),row(1,Number.MAX_SAFE_INTEGER+1),
    {...row(1,2), maschine:'REAL'}, {...row(1,2), extra:true}, row('1',2)]) {
    assert.throws(() => run([row(0,0),bad]));
  }
  assert.throws(() => pruefen({art:'REAL',meldungen:[]}));
  assert.throws(() => run(Array.from({length:501}, () => row(1,0))));
});
