'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
function page(){
 class Element{
  constructor(){this.children=[];this.handlers={};this.textContent='';this.value='';}
  append(x){this.children.push(x);this.lastChild=x;}
  replaceChildren(){this.children=[];this.lastChild=null;}
  addEventListener(name,fn){this.handlers[name]=fn;}
 }
 const elements=Object.fromEntries(['scenario','summary','rows','unused','input','check','reset','error'].map(k=>[k,new Element()]));
 elements.scenario.value='basis';
 vm.runInNewContext(script,{document:{getElementById:k=>elements[k],createElement:()=>new Element()},structuredClone});
 return elements;
}
test('Startansicht und Szenarien zeigen offene Zuordnungen',()=>{
 const p=page();assert.match(p.summary.textContent,/1 von 2/);
 for(const s of ['falsch','storno','doppelt']){
  p.scenario.value=s;p.scenario.handlers.change();assert.match(p.summary.textContent,/0 von 2/);
 }
});
test('JSON lokal prüfen und fehlerhafte Eingaben anzeigen',()=>{
 const p=page();const d=JSON.parse(p.input.value);d.pruefungen[1].status='bestaetigt';
 p.input.value=JSON.stringify(d);p.check.handlers.click();assert.match(p.summary.textContent,/2 von 2/);
 p.input.value='{';p.check.handlers.click();assert.match(p.error.textContent,/Ungültiges JSON/);
 p.reset.handlers.click();assert.match(p.summary.textContent,/1 von 2/);
});
test('keine externen Skripte oder Datenübertragung im Beispiel',()=>{
 assert.doesNotMatch(html,/<script[^>]+src=|\bfetch\s*\(|XMLHttpRequest|sendBeacon/);
});

test('Freiwillige Projektanfrage ist dem Chargen-Prüfwerkzeug zugeordnet',()=>{
 const match=html.match(/href="([^"]+)"[^>]*>Eigenen Chargenweg beschreiben/);
 assert.ok(match);
 const url=new URL(match[1].replaceAll('&amp;','&'));
 assert.equal(url.origin,'https://anesda-nord.de');
 assert.equal(url.pathname,'/projektanfrage');
 assert.equal(url.searchParams.get('thema'),'software');
 assert.equal(url.searchParams.get('beispiel'),'charge');
 assert.equal(url.searchParams.get('utm_source'),'maschinenmeldungen-lernen');
 assert.equal(url.searchParams.get('utm_medium'),'lernwerkzeug');
 assert.equal(url.searchParams.get('utm_campaign'),'chargen-pruefbelege');
});
