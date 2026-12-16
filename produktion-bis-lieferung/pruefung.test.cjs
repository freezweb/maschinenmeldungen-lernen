'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { pruefen } = require('./pruefung.cjs');
const demo = require('./demo.json');
const input = () => structuredClone(demo);

test('Übergabe, wiederholte Meldung und offene Lieferung bleiben getrennt', () => {
  const r = pruefen(input());
  assert.equal(r.auftragsuebergabe[0].state, 'bereit');
  assert.equal(r.rueckmeldung.accepted.length, 2);
  assert.equal(r.rueckmeldung.duplicates[0].ignored, 1);
  assert.equal(r.lieferzuordnung.lieferungen['L-02'].nicht_zugeordnet_g, 3000);
  assert.deepEqual(r.offeneLieferungen, ['L-02']);
  assert.equal(r.pruefungenOhneOffenePunkte, false);
  assert.equal(r.buchung, false);
});
test('vollständige deklarierte Lieferzuordnung', () => {
  const d = input(); d.lieferungen[1].zuordnungen[1].menge_g = 3000;
  assert.equal(pruefen(d).pruefungenOhneOffenePunkte, true);
});
test('fehlender oder widersprüchlicher Empfang hält Meldungen zurück', () => {
  for (const empfang of [[], [...demo.empfang, {schluessel:'A-17@2',ziel:'ANDERES',status:'received'}]]) {
    const d = input(); d.empfang = empfang; d.lieferungen = [];
    const r = pruefen(d);
    assert.equal(r.rueckmeldung.accepted.length, 0);
    assert.equal(r.rueckmeldung.held.length, 2);
    assert.equal(r.pruefungenOhneOffenePunkte, false);
  }
});
test('keine automatische Umrechnung von Stück in Gramm', () => {
  const d = input(); d.massenplaene = []; d.lieferungen = [];
  const r = pruefen(d);
  assert.deepEqual(r.fehlendeMassenplaene, ['A-17@2']);
  assert.equal(r.rueckmeldung.accepted.length, 0);
  assert.equal(r.pruefungenOhneOffenePunkte, false);
});
test('widersprüchliche Ereignisse dürfen keine Liefercharge erzeugen', () => {
  const d = input(); d.meldungen[1].outputG = 9000;
  assert.throws(() => pruefen(d), /Unbekannte Charge/);
});
test('Überzuordnung wird abgewiesen', () => {
  const d = input(); d.lieferungen[0].zuordnungen[0].menge_g = 9000;
  assert.throws(() => pruefen(d), /Liefermenge/);
});
test('doppelte Massenpläne und bekannte Altstände werden nicht still übernommen', () => {
  const d = input(); d.massenplaene.push(d.massenplaene[0]);
  assert.throws(() => pruefen(d), /Massenplan/);
  const e = input(); e.uebergabe.known = e.uebergabe.orders;
  assert.throws(() => pruefen(e), /neu angebotene/);
});
