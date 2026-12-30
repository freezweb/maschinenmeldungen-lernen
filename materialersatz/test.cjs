'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const html = fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const match = html.match(/<script id="model">([\s\S]*?)<\/script>/);
assert.ok(match, 'Modell fehlt');
const model = vm.runInNewContext(match[1]+'; Materialersatz', {Date,Number,Map,JSON,Error,Object,Array,Math});
const fresh = () => JSON.parse(JSON.stringify(model.beispiel));
const run = d => model.pruefen(d);
test('Beispiel ordnet beide tatsächlichen Chargen zu',()=>{
  const r=run(fresh()); assert.equal(r.zugeordnetG,100000); assert.equal(r.offenG,0);
  assert.equal(r.fehler.length,0); assert.equal(r.zeilen[1].charge,'B09');
});
test('Freigabe allein ist kein Verbrauch',()=>{
  const d=fresh(); d.ereignisse=[]; const r=run(d);
  assert.equal(r.zugeordnetG,0); assert.equal(r.offenG,100000);
});
test('Identische Wiederholung wird einmal gezählt',()=>{
  const d=fresh(); d.ereignisse.push({...d.ereignisse[1]});
  const r=run(d); assert.equal(r.zugeordnetG,100000); assert.equal(r.wiederholungen,1);
});
test('Widersprüchliche Wiederholung bleibt offen',()=>{
  const d=fresh(); d.ereignisse.push({...d.ereignisse[1],g:20000});
  assert.equal(run(d).fehler.length,1); assert.equal(run(d).status,'Klärung erforderlich');
});
test('Ersatz ohne Freigabe wird nicht zugeordnet',()=>{
  const d=fresh(); delete d.ereignisse[1].freigabe;
  assert.equal(run(d).zugeordnetG,70000); assert.equal(run(d).fehler.length,1);
});
test('Falscher Gang und abgelaufene Freigabe werden abgewiesen',()=>{
  const a=fresh(); a.freigaben[0].gang='G-20'; assert.equal(run(a).fehler.length,1);
  const b=fresh(); b.ereignisse[1].zeit='2026-12-01T16:00:01Z'; assert.equal(run(b).fehler.length,1);
});
test('Freigabemenge gilt über mehrere Ereignisse',()=>{
  const d=fresh(); d.ereignisse.push({...d.ereignisse[1],id:'E-3',g:1});
  assert.equal(run(d).zugeordnetG,100000); assert.equal(run(d).fehler.length,1);
});
test('Verknüpftes Storno entfernt nur den referenzierten Verbrauch',()=>{
  const d=fresh(); d.ereignisse.push({id:'S-1',typ:'storno',auftrag:'F-218',gang:'G-10',
    bezug:'E-2',grund:'Falsche Charge',zeit:'2026-12-01T10:00:00Z'});
  const r=run(d); assert.equal(r.zugeordnetG,70000); assert.equal(r.offenG,30000);
  d.ereignisse.push({...d.ereignisse[2],id:'S-2'}); assert.equal(run(d).fehler.length,1);
});
test('Ungültige Kalenderdaten und Mengen bleiben ungeklärt',()=>{
  const a=fresh(); a.ereignisse[1].zeit='2026-02-31T09:10:00Z'; assert.equal(run(a).fehler.length,1);
  const b=fresh(); b.ereignisse[1].g=-1; assert.equal(run(b).fehler.length,1);
});
test('Planüberschreitung wird sichtbar',()=>{
  const d=fresh(); d.auftrag.planG=90000; assert.equal(run(d).status,'Klärung erforderlich');
});
