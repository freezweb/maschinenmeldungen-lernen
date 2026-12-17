'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {execFileSync}=require('node:child_process');
test('Browserdatei entspricht den Quellen',()=>execFileSync(process.execPath,[require.resolve('./build.cjs'),'--check']));
test('Prüfen, Ergänzen, Konflikt und Zurücksetzen im Browsercode',()=>{
  const html=fs.readFileSync(require.resolve('./index.html'),'utf8');
  assert.match(html,/connect-src 'none'/);
  const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
  const initial=JSON.stringify(require('./demo.json'),null,2);
  const elements=Object.fromEntries(['input','output','check','reset','complete'].map(id=>
    [id,{value:id==='input'?initial:'',textContent:'',addEventListener(_,fn){this.oninput=fn;}}]));
  vm.runInNewContext(script,{document:{getElementById:id=>elements[id]}});
  elements.check.onclick();assert.match(elements.output.textContent,/Fehlend: DEMO-KARTON-3/);
  elements.complete.onclick();assert.match(elements.output.textContent,/Erneute Prüfung/);
  elements.check.onclick();assert.match(elements.output.textContent,/Fehlend: keine/);
  const bad=JSON.parse(initial);bad.scans.push({event:'DEMO-E1',load:'DEMO-LADUNG-1',unit:'DEMO-PAL-2'});
  elements.input.value=JSON.stringify(bad);elements.input.oninput();elements.check.onclick();
  assert.match(elements.output.textContent,/abgewiesen/);
  elements.reset.onclick();assert.equal(elements.input.value,initial);
});
