'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {execFileSync}=require('node:child_process');
test('Generierte Browserdatei ist aktuell',()=>execFileSync(process.execPath,[require.resolve('./build.cjs'),'--check']));
test('Browserbedienung zeigt fehlende Referenzen und Konflikte',()=>{
  const html=fs.readFileSync(require.resolve('./index.html'),'utf8');
  assert.match(html,/connect-src 'none'/);
  const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
  const el=Object.fromEntries(['mode','missing','replay','conflict','rows','result','reset'].map(id=>[id,
    {value:id==='mode'?'overlap':'',checked:false,textContent:'',handlers:{},addEventListener(n,f){this.handlers[n]=f;}}]));
  vm.runInNewContext(script,{document:{getElementById:id=>el[id]}});
  assert.match(el.result.textContent,/Explizite Referenzen/);
  el.missing.checked=true;el.missing.handlers.change();assert.match(el.result.textContent,/E2 → A2/);
  el.conflict.checked=true;el.conflict.handlers.change();assert.match(el.result.textContent,/abgewiesen/);
  el.reset.handlers.click();assert.equal(el.missing.checked,false);assert.doesNotMatch(el.result.textContent,/abgewiesen/);
});
