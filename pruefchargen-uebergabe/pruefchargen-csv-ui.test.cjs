const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const csv=require('./pruefchargen-csv.js'),logic=require('./pruefuebergabe.js');
const code=fs.readFileSync(__dirname+'/pruefchargen-csv-ui.js','utf8');
function setup(){
  const ids=['csv-file','csv-input','csv-result','csv-run','csv-example'];
  const e=Object.fromEntries(ids.map(k=>[k,{value:'',textContent:'',addEventListener(n,f){this[n]=f;}}]));
  vm.runInNewContext(code,{document:{getElementById:k=>e[k]},PruefchargenCsv:csv,Pruefuebergabe:logic});
  return e;
}
test('Beispiel und fehlerhafte Eingaben erscheinen als Text',()=>{
  const e=setup();e['csv-example'].onclick();
  assert.equal(JSON.parse(e['csv-result'].textContent)[0].status,'Klärung');
  e['csv-input'].value='<script>';e['csv-run'].onclick();
  assert.match(e['csv-result'].textContent,/Prüfung gestoppt/);
  assert.doesNotMatch(code,/fetch|XMLHttpRequest|WebSocket|sendBeacon/);
});
test('Datei wird nur lokal geladen und Größenlimit geprüft',async()=>{
  const e=setup(),f=e['csv-file'];
  f.files=[{size:10,text:async()=> 'lokaler Inhalt'}];await f.change();
  assert.equal(e['csv-input'].value,'lokaler Inhalt');
  f.files=[{size:csv.limit+1,text:async()=>{throw Error('must not read');}}];await f.change();
  assert.match(e['csv-result'].textContent,/größer/);
});
