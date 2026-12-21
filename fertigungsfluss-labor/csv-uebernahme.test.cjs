'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {fields,inspect,convert}=require('./csv-uebernahme.js');
const csv='orderId;revision;machineId;itemId;drawingRevision;materialLot;quantity;unit;status\nAU-10;2;M-01;TEIL-01;Z-03;CH-12;24;Stueck;freigegeben';
const map=Object.fromEntries(fields.map((f,i)=>[f,i]));
test('Explizite Zuordnung übernimmt Werte mit Typen',()=>{
  assert.equal(inspect(csv).rows.length,1);
  assert.deepEqual(convert(csv,map)[0],{orderId:'AU-10',revision:2,machineId:'M-01',itemId:'TEIL-01',drawingRevision:'Z-03',materialLot:'CH-12',quantity:24,unit:'Stueck',status:'freigegeben'});
});
test('Spaltenreihenfolge ist frei, Zuordnung bleibt ausdrücklich',()=>{
  const text='status;unit;quantity;materialLot;drawingRevision;itemId;machineId;revision;orderId\nfreigegeben;Stueck;24;CH-12;Z-03;TEIL-01;M-01;2;AU-10';
  assert.deepEqual(convert(text,Object.fromEntries(fields.map((f,i)=>[f,8-i]))),convert(csv,map));
});
test('Fehlende oder doppelte Spalten werden abgewiesen',()=>{
  assert.throws(()=>convert(csv,{...map,status:0}));
  assert.throws(()=>inspect('a;a\n1;2'));
});
test('Keine erfundenen Mengen oder Freigaben',()=>{
  for(const text of [csv.replace(';24;',';0;'),csv.replace(';24;',';2.5;'),csv.replace('freigegeben','entwurf'),csv.replace('M-01',''),csv.replace(';Stueck;',';kg;')])
    assert.throws(()=>convert(text,map));
});
test('CSV mit BOM und CRLF funktioniert, beschädigte Zeilen scheitern',()=>{
  assert.deepEqual(convert('\uFEFF'+csv.replace('\n','\r\n'),map),convert(csv,map));
  assert.throws(()=>convert(csv+';extra',map));
  assert.throws(()=>inspect('x\n"offen'));
});
test('Übernommene Aufträge bleiben der bestehenden Zielprüfung unterworfen',()=>{
  const {evaluate}=require('./fluss.js');
  const orders=convert(csv,map);
  assert.equal(evaluate({routes:[],known:[],orders,receipts:[]}).orders[0].state,'klaeren');
  assert.equal(evaluate({routes:[{machineId:'M-01',targetId:'ZIEL-01'}],known:[],orders,receipts:[]}).orders[0].state,'bereit');
});
