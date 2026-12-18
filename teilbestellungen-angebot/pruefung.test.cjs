const test = require('node:test');
const assert = require('node:assert/strict');
const {pruefeTeilbestellungen: check} = require('./pruefung.js');
const a = {id:'A-1', revision:2, menge:10};
const po = (id, menge, anzahlung='bestaetigt', extra={}) => ({id, angebot:'A-1', revision:2, menge, anzahlung, ...extra});
test('Teilbestellungen und offene Anzahlung getrennt', () => {
  const r=check(a,[po('B-1',6),po('B-2',4,'offen')]);
  assert.equal(r.rest,0); assert.equal(r.fertigungsVorschau,6);
  assert.equal(r.rows[1].status,'anzahlung_offen');
});
test('identische Wiederholung zählt einmal', () => {
  const r=check(a,[po('B-1',6),po('B-1',6)]);
  assert.equal(r.rest,4); assert.equal(r.fertigungsVorschau,6); assert.equal(r.rows[0].wiederholungen,1);
});
test('widersprüchliche Kennung bleibt offen', () => {
  const r=check(a,[po('B-1',6),po('B-1',4)]);
  assert.equal(r.rest,null); assert.equal(r.fertigungsVorschau,null); assert.equal(r.rows[0].status,'offen');
});
test('Übermenge stellt alle Kandidaten zurück', () => {
  const r=check(a,[po('B-1',6),po('B-2',5)]);
  assert.equal(r.rest,null); assert.ok(r.rows.every(x=>x.status==='offen'));
});
test('alter Angebotsstand bleibt offen', () => {
  assert.equal(check(a,[po('B-1',6,'bestaetigt',{revision:1})]).rest,null);
});
test('ein Konflikt verhindert die gesamte Vorschau', () => {
  const r=check(a,[po('B-1',6),po('B-2',4),po('B-2',3)]);
  assert.equal(r.fertigungsVorschau,null); assert.ok(r.rows.every(x=>x.status==='offen'));
});
test('fehlende Kennung und ungültige Mengen verhindern Restzusage', () => {
  assert.equal(check(a,[{},po('B-1',-1)]).rest,null);
  assert.equal(check(a,[po('B-1',1.5)]).rest,null);
});
test('leere Liste und ungültiges Angebot', () => {
  assert.equal(check(a,[]).rest,10); assert.throws(()=>check({...a,menge:0},[]));
});
