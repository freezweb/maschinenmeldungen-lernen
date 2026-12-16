'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {evaluate}=require('./core.cjs');
const demo=()=>structuredClone(require('./demo.json'));
test('Auftrag, bestätigter Empfang und zwei eindeutige Rückmeldungen',()=>{
  const r=evaluate(demo());
  assert.equal(r.preview[0].targetId,'ZIEL-1');
  assert.deepEqual(r.events.map(x=>x.state),['beruecksichtigt','wiederholung','beruecksichtigt']);
  assert.deepEqual(r.orders[0],{key:'A-17@2',receipt:'received',counted:12,remaining:8});
});
test('Verlorene Empfangsantwort bleibt unklar',()=>{
  const d=demo();d.acks=[];const r=evaluate(d);
  assert.equal(r.orders[0].counted,0);assert.equal(r.orders[0].remaining,null);
});
test('Falsches Ziel und widersprüchliche Empfangsantworten sperren',()=>{
  const d=demo();d.acks[0].targetId='ANDERES-ZIEL';
  assert.equal(evaluate(d).orders[0].remaining,null);
  d.acks=[{key:'A-17@2',targetId:'ZIEL-1',status:'received'},
          {key:'A-17@2',targetId:'ZIEL-1',status:'rejected'}];
  assert.equal(evaluate(d).orders[0].counted,0);
});
test('Widersprüchliche Ereignis-ID wird vollständig zurückgestellt',()=>{
  const d=demo();d.events[1].quantity=6;const r=evaluate(d);
  assert.deepEqual(r.events.map(x=>x.state),['klaeren','klaeren','beruecksichtigt']);
  assert.equal(r.orders[0].counted,7);assert.equal(r.orders[0].remaining,null);
});
test('Andere Charge, Maschine oder Revision wird nicht gezählt',()=>{
  for(const [field,value] of [['materialLot','LOT-8'],['machineId','M-2'],['revision',1]]) {
    const d=demo();d.events=[{...d.events[0],[field]:value}];
    assert.equal(evaluate(d).events[0].state,'klaeren');
    assert.equal(evaluate(d).orders[0].counted,0);
  }
});
test('Übermenge sperrt die gesamte Auftragsgruppe',()=>{
  const d=demo();d.events[2].quantity=30;const r=evaluate(d);
  assert.equal(r.orders[0].counted,0);assert.equal(r.orders[0].remaining,null);
  assert.ok(r.events.every(x=>x.state==='klaeren'));
});
test('Nicht zuordenbare Rückmeldung verhindert sichere Restmenge',()=>{
  const d=demo();d.events.push({quantity:1});const r=evaluate(d);
  assert.equal(r.orders[0].counted,12);assert.equal(r.orders[0].remaining,null);
});
test('Nicht freigegebener Auftrag erzeugt keinen Vorschauauftrag',()=>{
  const d=demo();d.orders[0].status='entwurf';const r=evaluate(d);
  assert.equal(r.preview.length,0);assert.ok(r.events.every(x=>x.state==='klaeren'));
});
test('Mehrdeutige Maschinenroute blockiert Übergabe',()=>{
  const d=demo();d.routes.push({machineId:'M-1',targetId:'ZIEL-2'});
  assert.equal(evaluate(d).preview.length,0);
});
test('Gleiche Ereignis-ID an verschiedenen Maschinen ist keine globale ID',()=>{
  const d=demo();d.orders.push({...d.orders[0],orderId:'A-18',machineId:'M-2'});
  d.routes.push({machineId:'M-2',targetId:'ZIEL-2'});
  d.acks.push({key:'A-18@2',targetId:'ZIEL-2',status:'received'});
  d.events.push({...d.events[0],machineId:'M-2',orderId:'A-18'});
  assert.deepEqual(evaluate(d).orders.map(x=>x.counted),[12,5]);
});
test('Keine Veränderung der Eingabe, keine externen Aktionen',()=>{
  const d=demo(),before=JSON.stringify(d);evaluate(d);assert.equal(JSON.stringify(d),before);
});
test('Listen und Mengenbegrenzung werden geprüft',()=>{
  assert.throws(()=>evaluate({}));
  const d=demo();d.events=Array(5001).fill(null);assert.throws(()=>evaluate(d));
});
