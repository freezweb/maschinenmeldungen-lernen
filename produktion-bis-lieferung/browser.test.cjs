'use strict';
const test=require('node:test'), assert=require('node:assert/strict');
const fs=require('node:fs'), vm=require('node:vm');
const {execFileSync}=require('node:child_process');
test('Browserdatei entspricht den Quellen',()=>{
  execFileSync(process.execPath,[require.resolve('./build.cjs'),'--check']);
});
test('Lokale Browserprüfung und Zurücksetzen',()=>{
  const html=fs.readFileSync(require.resolve('./index.html'),'utf8');
  const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
  const demo=JSON.stringify(require('./demo.json'),null,2);
  const elements=Object.fromEntries(['input','output','check','reset','complete'].map(id=>
    [id,{value:id==='input'?demo:'',textContent:'',addEventListener(_,fn){this.oninput=fn;}}]));
  vm.runInNewContext(script,{document:{getElementById:id=>elements[id]}});
  elements.check.onclick();
  assert.equal(JSON.parse(elements.output.textContent).lieferzuordnung.lieferungen['L-02'].nicht_zugeordnet_g,3000);
  elements.complete.onclick();elements.check.onclick();
  assert.equal(JSON.parse(elements.output.textContent).pruefungenOhneOffenePunkte,true);
  elements.input.value='{';elements.input.oninput();
  assert.match(elements.output.textContent,/Erneute Prüfung/);
  elements.check.onclick();assert.match(elements.output.textContent,/abgewiesen/);
  elements.reset.onclick();assert.equal(elements.input.value,demo);
});
