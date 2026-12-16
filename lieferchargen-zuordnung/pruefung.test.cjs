'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { pruefen } = require('./pruefung.cjs');
const demo = require('./demo.json');
const kopie = () => structuredClone(demo);

test('Teillieferung und unbekannter Anteil bleiben getrennt', () => {
  const r = pruefen(kopie());
  assert.equal(r.lieferungen['L-01'].status, 'rechnerisch_zugeordnet');
  assert.equal(r.lieferungen['L-02'].nicht_zugeordnet_g, 3000);
  assert.equal(r.lieferungen['L-02'].status, 'offen');
  assert.equal(r.chargen['FERTIG-A'].rechnerisch_nicht_zugeordnet_g, 0);
  assert.equal(r.chargen['FERTIG-B'].zugeordnet_g, 0);
  assert.equal(r.vollstaendigkeit, 'nicht_bewiesen');
});
test('Ueberzuordnung einer Charge wird abgewiesen', () => {
  const d = kopie(); d.chargen[0].menge_g = 9000;
  assert.throws(() => pruefen(d), /Chargenmenge/);
});
test('Liefermenge darf nicht ueberschritten werden', () => {
  const d = kopie(); d.lieferungen[0].menge_g = 7000;
  assert.throws(() => pruefen(d), /Liefermenge/);
});
test('Unbekannte und doppelte Zuordnungen werden abgewiesen', () => {
  const d = kopie(); d.lieferungen[0].zuordnungen[0].charge = 'FEHLT';
  assert.throws(() => pruefen(d), /Unbekannte Charge/);
  const e = kopie(); e.lieferungen[0].zuordnungen.push(e.lieferungen[0].zuordnungen[0]);
  assert.throws(() => pruefen(e), /Doppelte Zuordnung/);
});
test('Keine Rundung oder implizite Umrechnung', () => {
  const d = kopie(); d.lieferungen[0].zuordnungen[0].menge_g = 1.5;
  assert.throws(() => pruefen(d), /Grammzahl/);
  d.lieferungen[0].zuordnungen[0].menge_g = '8000';
  assert.throws(() => pruefen(d), /Grammzahl/);
});
test('Doppelte Stammdaten werden abgewiesen', () => {
  const d = kopie(); d.chargen.push(d.chargen[0]);
  assert.throws(() => pruefen(d), /Doppelte Charge/);
  const e = kopie(); e.lieferungen.push(e.lieferungen[0]);
  assert.throws(() => pruefen(e), /Doppelte Lieferung/);
});
