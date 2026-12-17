'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const {pruefen,qty,format} = require('./pruefung.cjs');
const demo = require('./demo.json');
const input = () => structuredClone(demo);

test('mehrere Chargen in einer Zeile bleiben getrennt', () => {
  const {lines} = pruefen(input());
  assert.deepEqual(lines.map(x=>[x.batch,x.transferred,x.consumed,x.difference,x.status]),
    [['A','5','2.25','2.75','Restmenge'],['B','5','2','3','Restmenge']]);
});
test('Dezimalmengen ohne Gleitkommafehler', () => {
  assert.equal(format(qty('0.1')+qty('0.2')), '0.3');
  for (const n of ['-1','1e2','1.0000001',1,null]) assert.throws(()=>qty(n));
});
test('Legacy-Charge und Überverbrauch', () => {
  const d=input(); delete d.manufacture.items[0].serial_and_batch_bundle;
  Object.assign(d.manufacture.items[0],{batch_no:'A',transfer_qty:'6'});
  assert.equal(pruefen(d).lines[0].status,'Ueberverbrauch');
});
test('unbekannte Charge erzeugt keinen erfundenen Transfer', () => {
  const d=input(); d.bundles['B-M'].entries[0].batch_no='C';
  assert.equal(pruefen(d).lines.find(x=>x.batch==='C').status,'kein_Transferbeleg');
});
test('fehlende, falsche und widersprüchliche Bundles ablehnen', () => {
  for (const change of [
    d=>delete d.bundles['B-M'],
    d=>d.bundles['B-M'].voucher_detail_no='OTHER',
    d=>d.bundles['B-M'].entries[0].qty='-3',
    d=>d.bundles['B-M'].entries[0].qty='2.25',
    d=>d.manufacture.items[0].batch_no='A'
  ]) { const d=input(); change(d); assert.throws(()=>pruefen(d)); }
});
test('keine Entwürfe oder fremden Fertigungsaufträge vergleichen', () => {
  const d=input(); d.transfer.docstatus=0; assert.throws(()=>pruefen(d));
  const e=input(); e.manufacture.work_order='WO-2'; assert.throws(()=>pruefen(e));
});
test('Einheiten bleiben getrennt', () => {
  const d=input(); d.manufacture.items[0].stock_uom='g';
  assert.equal(pruefen(d).lines.filter(x=>x.status==='kein_Transferbeleg').length,2);
});
