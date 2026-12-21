'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const {evaluate} = require('./fluss.js');
const demo = require('./beispiel.json');
const copy = () => structuredClone(demo);
test('Beispiel trennt Empfang, Prüfung und simulierte Anwendung', () => {
  const r=evaluate(copy());
  assert.deepEqual(r.receipts.map(x=>x.result),['received','duplicate','out_of_sequence','validated','applied','no_candidate']);
  assert.equal(r.candidates[0].simulatedStage,'applied');
  assert.equal(r.orders[1].state,'klaeren');
});
test('Empfang allein bedeutet keine Anwendung', () => {
  const d=copy();d.receipts=d.receipts.slice(0,1);
  assert.equal(evaluate(d).candidates[0].simulatedStage,'received');
});
test('Falsches Ziel und widersprüchliche Quittungskennung bleiben sichtbar', () => {
  const d=copy();d.receipts[0].targetId='ZIEL-99';
  assert.deepEqual(evaluate(d).receipts.slice(0,2).map(x=>x.result),['wrong_target','conflict']);
});
test('Alte Revision und fehlende Freigabe erzeugen keinen Kandidaten', () => {
  const d=copy();d.orders.push({...d.orders[0],revision:3,status:'entwurf'});
  d.known=[{...d.orders[0],revision:3}];
  assert.equal(evaluate(d).candidates.length,0);
  assert.equal(evaluate(d).receipts[0].result,'no_candidate');
});
test('Unbekannte Revision und ungültige Daten werden nicht angewendet', () => {
  const d=copy();d.receipts=[{...d.receipts[0],revision:9},null];
  assert.deepEqual(evaluate(d).receipts.map(x=>x.result),['no_candidate','invalid']);
});
test('Widersprüchliche Auftragsstände werden zurückgestellt', () => {
  const d=copy();d.orders.push({...d.orders[0],quantity:25});
  assert.equal(evaluate(d).candidates.length,0);
});
test('Eingaben bleiben unverändert und Grenzen werden geprüft', () => {
  const d=copy(), before=JSON.stringify(d);evaluate(d);assert.equal(JSON.stringify(d),before);
  assert.throws(()=>evaluate({...d,receipts:Array(501).fill(null)}));
});
