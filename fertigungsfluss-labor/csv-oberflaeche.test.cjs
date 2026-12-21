'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const csvApi=require('./csv-uebernahme.js'),flow=require('./fluss.js');
function setup(){
  class Element{
    constructor(){this.value='';this.textContent='';this.children=[];this.handlers={};this.disabled=false}
    append(e){this.children.push(e)}
    replaceChildren(){this.children=[]}
    addEventListener(n,f){this.handlers[n]=f}
    dispatchEvent(e){this.handlers[e.type]?.(e)}
  }
  const ids=['csv-source','csv-file','csv-mapping','csv-apply','csv-status','csv-inspect','input'];
  const els=Object.fromEntries(ids.map(id=>[id,new Element()]));
  els['csv-source'].value='orderId;revision;machineId;itemId;drawingRevision;materialLot;quantity;unit;status\nAU-10;2;M-01;TEIL-01;Z-03;CH-12;24;Stueck;freigegeben';
  els.input.value=JSON.stringify({routes:[{machineId:'M-01',targetId:'ZIEL-01'}],known:[],orders:[],receipts:[]});
  const document={documentElement:{lang:'de'},getElementById:id=>els[id],createElement:()=>new Element()};
  vm.runInNewContext(fs.readFileSync(require.resolve('./csv-oberflaeche.js'),'utf8'),
    {document,FertigungsCsvUebernahme:csvApi,FertigungsFluss:flow,Event:class{constructor(type){this.type=type}}});
  return els;
}
test('Oberfläche prüft Spalten vor Übernahme und erhält den Kontext',()=>{
  const e=setup();e['csv-inspect'].onclick();
  assert.equal(e['csv-mapping'].children.length,9);
  e['csv-apply'].onclick();
  const data=JSON.parse(e.input.value);
  assert.equal(data.orders[0].quantity,24);
  assert.equal(data.routes[0].targetId,'ZIEL-01');
  assert.match(e['csv-status'].textContent,/lokal übernommen/);
});
test('Geänderter Text verwirft die alte Zuordnung',()=>{
  const e=setup();e['csv-inspect'].onclick();
  const before=e.input.value;e['csv-source'].handlers.input();
  assert.equal(e['csv-apply'].disabled,true);
  e['csv-apply'].onclick();assert.equal(e.input.value,before);
});
test('Fehlerhafte Zuordnung verändert das JSON nicht',()=>{
  const e=setup();e['csv-inspect'].onclick();
  e['csv-mapping'].children[0].children[0].value='';
  const before=e.input.value;e['csv-apply'].onclick();
  assert.equal(e.input.value,before);
  assert.match(e['csv-status'].textContent,/prüfen/);
});
