'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const {zuordnen} = require('./core.cjs');
const demo = require('./demo.json');
const copy = () => structuredClone(demo);
test('gleicher Artikel, getrennte Chargen und Prüfstatus', () => {
  const r = zuordnen(copy());
  assert.deepEqual(r.zeilen.map(x => x.status), ['zugeordnet', 'offen']);
  assert.deepEqual(r.zeilen.map(x => x.pruefId), ['QI-1','QI-2']);
});
test('falsche Charge wird nicht über Artikel oder Beleg zugeordnet', () => {
  const d=copy(); d.pruefungen[0].charge='LOT-X';
  assert.equal(zuordnen(d).zeilen[0].status,'offen');
  assert.ok(zuordnen(d).nichtVerwendetePruefIds.includes('QI-1'));
});
test('stornierter Beleg zählt nicht', () => {
  const d=copy(); d.pruefungen[0].status='storniert';
  assert.equal(zuordnen(d).zeilen[0].pruefId,null);
});
test('mehrere aktive Prüfungen bleiben offen', () => {
  const d=copy(); d.pruefungen.push({...d.pruefungen[0],id:'QI-3'});
  assert.equal(zuordnen(d).zeilen[0].status,'offen');
});
test('identische Wiederholung derselben Prüf-ID zählt einmal', () => {
  const d=copy(); d.pruefungen.push({...d.pruefungen[0]});
  assert.equal(zuordnen(d).zeilen[0].status,'zugeordnet');
});
test('widersprüchliche Wiederholung sperrt Zuordnung', () => {
  const d=copy(); d.pruefungen.push({...d.pruefungen[0],status:'storniert'});
  assert.equal(zuordnen(d).zeilen[0].status,'offen');
});
test('doppelte Belegzeile bleibt offen', () => {
  const d=copy(); d.zeilen.push({...d.zeilen[0]});
  assert.equal(zuordnen(d).zeilen[0].status,'offen');
  assert.equal(zuordnen(d).zeilen[2].status,'offen');
});
test('fehlende Pflichtfelder und ungültige Mengen werden abgewiesen', () => {
  const d=copy(); delete d.pruefungen[0].charge;
  assert.throws(() => zuordnen(d));
  const e=copy(); e.zeilen[0].menge=-1;
  assert.throws(() => zuordnen(e));
});
test('Eingabe bleibt unverändert', () => {
  const d=copy(), before=JSON.stringify(d); zuordnen(d);
  assert.equal(JSON.stringify(d),before);
});
