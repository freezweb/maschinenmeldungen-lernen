'use strict';
const test=require('node:test'), assert=require('node:assert/strict');
const fs=require('node:fs'), path=require('node:path'), vm=require('node:vm');
const {bundle}=require('./build-browser.cjs');
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8').replace(/\r\n/g,'\n');
test('browser bundle matches the tested ledger source',()=>assert.equal(read('ledger-browser.js'),bundle()));
test('browser bundle executes without Node APIs',()=>{
  const context=vm.createContext({}); vm.runInContext(read('ledger-browser.js'),context);
  assert.equal(vm.runInContext('typeof ChargenLedger.replay',context),'function');
});
test('form renders default data and handles invalid amounts locally',()=>{
  const elements={}, handlers={};
  function el(){return {children:[],textContent:'',append(...v){this.children.push(...v);},
    replaceChildren(){this.children=[];},addEventListener(k,f){handlers[k]=f;}};}
  for(const [k,v] of Object.entries({received:'10000',consumed:'6000',returned:'1500',reclassified:'2000'}))
    elements[k]=Object.assign(el(),{value:v});
  elements['movement-form']=el(); elements.result=el(); elements['download-report']=el();
  const document={getElementById:k=>elements[k],createElement:()=>el()};
  const context=vm.createContext({document,setTimeout});
  vm.runInContext(read('ledger-browser.js'),context);vm.runInContext(read('app.js'),context);
  assert.match(elements.result.children[0].textContent,/3500 g.*2000 g.*4500 g/);
  assert.equal(elements['download-report'].disabled,false);
  handlers.input();
  assert.equal(elements['download-report'].disabled,true);
  elements.returned.value='9000';handlers.submit({preventDefault(){}});
  assert.match(elements.result.children[0].textContent,/Mengen nicht möglich/);
  assert.equal(elements['download-report'].disabled,true);
});
test('page uses only local scripts and labels all quantities',()=>{
  const html=read('index.html');
  for(const id of ['received','consumed','returned','reclassified']) assert.match(html,new RegExp('for="'+id+'"'));
  assert.doesNotMatch(html,/<script[^>]+src="https?:/);
});

test('Projektanfrage traegt die Zuordnung zur Chargen-Lernhilfe',()=>{
  const m=read('index.html').match(/href="([^"]+)"[^>]*>Chargen-Datenweg unverbindlich besprechen/);
  assert.ok(m);
  const u=new URL(m[1].replaceAll('&amp;','&'));
  assert.equal(u.origin,'https://anesda-nord.de');
  assert.equal(u.pathname,'/projektanfrage');
  for(const [k,v] of Object.entries({thema:'software',beispiel:'charge',utm_source:'maschinenmeldungen-lernen',utm_medium:'lernwerkzeug',utm_campaign:'chargen-teilbewegungen'})) assert.equal(u.searchParams.get(k),v);
});
