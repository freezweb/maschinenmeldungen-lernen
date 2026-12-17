'use strict';
const test=require('node:test'), assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
test('Projektanfrage enthält nur festen Kontext und keine Eingaben',()=>{
  const links=[...html.matchAll(/href="([^"]*projektanfrage[^"]*)"/g)].map(m=>m[1]);
  assert.deepEqual(links,['https://anesda-nord.de/projektanfrage?thema=software&amp;beispiel=beide&amp;utm_source=maschinenmeldungen-lernen&amp;utm_medium=lernwerkzeug&amp;utm_campaign=erpnext-chargenabgleich']);
});
test('Browser führt dieselbe Prüfung lokal aus und setzt zurück',()=>{
  const elements=Object.fromEntries(['json','status','result','check','reset'].map(id=>[id,{
    value:'',textContent:'',handlers:{},addEventListener(type,fn){this.handlers[type]=fn;}
  }]));
  vm.runInNewContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],{document:{getElementById:id=>elements[id]}});
  assert.match(elements.status.textContent,/2 Chargen/,elements.status.textContent);
  assert.equal(JSON.parse(elements.result.textContent).lines[0].difference,'2.75');
  elements.json.value='{';elements.check.handlers.click();
  assert.match(elements.status.textContent,/nicht auswertbar/);assert.equal(elements.result.textContent,'');
  elements.reset.handlers.click();assert.equal(JSON.parse(elements.result.textContent).lines.length,2);
});
test('Keine Netzwerkfunktion oder automatische Datenübertragung im Skript',()=>{
  const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
  assert.doesNotMatch(script,/fetch\(|XMLHttpRequest|sendBeacon|WebSocket|localStorage|sessionStorage/);
});
