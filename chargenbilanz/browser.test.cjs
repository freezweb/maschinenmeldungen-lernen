'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {execFileSync}=require('node:child_process');
test('Erzeugte Offline-Seite entspricht Quellen',()=>{
  execFileSync(process.execPath,[require.resolve('./build.cjs'),'--check']);
});
test('Browser und Konsolenmodell stimmen überein',()=>{
  const html=fs.readFileSync(require.resolve('./index.html'),'utf8');
  const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
  const demo=JSON.stringify(require('./demo.json'),null,2);
  const elements=Object.fromEntries(['input','output','query','check','reset','invalid','csv-file','csv-status'].map(id=>
    [id,{value:id==='input'?demo:'',textContent:'',addEventListener(_,fn){this.changed=fn;}}]));
  vm.runInNewContext(script,{TextEncoder,document:{getElementById:id=>elements[id]}});
  elements.query.value='DEMO-ROH-C';elements.check.onclick();
  assert.deepEqual(JSON.parse(elements.output.textContent),require('./pruefung.cjs').analyse(require('./demo.json'),'DEMO-ROH-C'));
  elements.invalid.onclick();elements.check.onclick();assert.match(elements.output.textContent,/mengenbilanz_widerspruechlich/);
  elements.reset.onclick();assert.equal(elements.input.value,demo);assert.equal(elements.query.value,'');
  elements.input.value='{';elements.input.changed();assert.match(elements.output.textContent,/Erneute Prüfung/);
  elements.check.onclick();assert.match(elements.output.textContent,/abgewiesen/);
  assert.doesNotMatch(html,/<script[^>]+src=|\bfetch\s*\(/i);
});

test('Freiwilliger Anfrageweg nutzt den bekannten Chargen-Einstieg',()=>{
  const html=fs.readFileSync(require.resolve('./index.html'),'utf8');
  const match=html.match(/<a href="([^"]+)">Projektanfrage zu Chargen öffnen<\/a>/);
  assert.ok(match);
  const url=new URL(match[1].replace(/&amp;/g,'&'));
  assert.equal(url.origin,'https://anesda-nord.de');
  assert.equal(url.pathname,'/projektanfrage');
  assert.equal(url.searchParams.get('thema'),'software');
  assert.equal(url.searchParams.get('beispiel'),'charge');
  assert.equal(url.searchParams.get('utm_source'),'maschinenmeldungen-lernen');
  assert.equal(url.searchParams.get('utm_medium'),'lernwerkzeug');
});

test('CSV wird lokal geprüft und bei Fehlern nicht übernommen',async()=>{
  const html=fs.readFileSync(require.resolve('./index.html'),'utf8');
  const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
  const initial=JSON.stringify(require('./demo.json'),null,2);
  const elements=Object.fromEntries(['input','output','query','check','reset','invalid','csv-file','csv-status'].map(id=>
    [id,{value:id==='input'?initial:'',textContent:'',files:[],addEventListener(_,fn){this.changed=fn;}}]));
  vm.runInNewContext(script,{TextEncoder,TextDecoder,document:{getElementById:id=>elements[id]}});
  const data=fs.readFileSync(require.resolve('./demo.csv'));
  elements['csv-file'].files=[{size:data.length,arrayBuffer:async()=>data}];
  await elements['csv-file'].onchange();
  assert.match(elements['csv-status'].textContent,/lokal übernommen/);
  assert.deepEqual(JSON.parse(elements.input.value),require('./demo.json'));
  elements.check.onclick();assert.match(elements.output.textContent,/nicht_bewiesen/);
  const previous=elements.input.value;
  elements['csv-file'].files=[{size:131073,arrayBuffer:async()=>{throw Error('must not read')}}];
  await elements['csv-file'].onchange();
  assert.match(elements['csv-status'].textContent,/abgewiesen/);
  assert.equal(elements.input.value,previous);
});
