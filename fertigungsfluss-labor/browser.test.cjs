'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
test('Gebautes HTML prüft das Beispiel und setzt es zurück',()=>{
  const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
  const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
  assert.equal(scripts.length,4);
  assert.ok(html.includes('releases/tag/fertigungsfluss-labor-v1.0.0'));
  assert.ok(html.includes('utm_campaign=fertigungsfluss-labor'));
  assert.ok(html.includes('beispiel=produktion&amp;utm_source=maschinenmeldungen-lernen'));
  const elements=Object.fromEntries(['input','result','check','reset','lang-toggle'].map(id=>[id,{
    value:id==='input'?JSON.stringify(require('./beispiel.json')):'',textContent:'',
    addEventListener(name,fn){this[name]=fn}
  }]));
  const labels=[{dataset:{i18n:'check'},textContent:'Ablauf prüfen'}];
  const document={documentElement:{lang:'de'},querySelectorAll:()=>labels,getElementById:id=>elements[id]};
  const ctx=vm.createContext({document});
  scripts.forEach(s=>vm.runInContext(s,ctx));
  elements['lang-toggle'].onclick();
  assert.equal(document.documentElement.lang,'en');
  assert.equal(labels[0].textContent,'Check sequence');
  elements['lang-toggle'].onclick();
  assert.equal(document.documentElement.lang,'de');
  elements.check.onclick();
  assert.equal(JSON.parse(elements.result.textContent).candidates[0].simulatedStage,'applied');
  elements['lang-toggle'].onclick();
  const english=JSON.parse(elements.result.textContent);
  assert.equal(english.orders[0].state,'ready');
  assert.equal(english.orders[1].reason,'Machine target is missing or ambiguous.');
  assert.match(english.limitation,/Simulation without/);
  elements['lang-toggle'].onclick();
  assert.equal(JSON.parse(elements.result.textContent).orders[0].state,'bereit');
  elements.input.value='{';elements.input.input();elements.check.onclick();
  assert.ok(elements.result.textContent);
  elements.reset.onclick();elements.check.onclick();
  assert.equal(JSON.parse(elements.result.textContent).receipts[1].result,'duplicate');
  assert.ok(html.includes('https://freezweb.github.io/maschinenmeldungen-lernen/fertigungsfluss-labor/'));
});
