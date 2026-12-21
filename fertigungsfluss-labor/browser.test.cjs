'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
test('Gebautes HTML prüft das Beispiel und setzt es zurück',()=>{
  const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
  const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
  assert.equal(scripts.length,3);
  assert.ok(html.includes('releases/tag/fertigungsfluss-labor-v1.0.0'));
  assert.ok(html.includes('utm_campaign=fertigungsfluss-labor'));
  assert.ok(html.includes('beispiel=produktion&amp;utm_source=maschinenmeldungen-lernen'));
  const elements=Object.fromEntries(['input','result','check','reset'].map(id=>[id,{
    value:id==='input'?JSON.stringify(require('./beispiel.json')):'',textContent:'',
    addEventListener(name,fn){this[name]=fn}
  }]));
  const ctx=vm.createContext({document:{getElementById:id=>elements[id]}});
  scripts.forEach(s=>vm.runInContext(s,ctx));
  elements.check.onclick();
  assert.equal(JSON.parse(elements.result.textContent).candidates[0].simulatedStage,'applied');
  elements.input.value='{';elements.input.input();elements.check.onclick();
  assert.ok(elements.result.textContent);
  elements.reset.onclick();elements.check.onclick();
  assert.equal(JSON.parse(elements.result.textContent).receipts[1].result,'duplicate');
  assert.ok(html.includes('https://freezweb.github.io/maschinenmeldungen-lernen/fertigungsfluss-labor/'));
});
