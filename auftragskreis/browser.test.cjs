'use strict';
const test=require('node:test'), assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {execFileSync}=require('node:child_process');
const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
function browser(){
  const elements=Object.fromEntries(['input','scenario','summary','result','check','reset'].map(id=>[id,{
    value:id==='scenario'?'normal':'',textContent:'',listeners:{},
    addEventListener(type,fn){this.listeners[type]=fn;},
    fire(type){this.listeners[type]();}
  }]));
  const context=vm.createContext({document:{getElementById:id=>elements[id]},structuredClone});
  const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert.equal(scripts.length,2);
  for(const [,script] of scripts) vm.runInContext(script,context,{timeout:1000});
  return elements;
}
test('Browserdatei stimmt mit Quellen überein',()=>{
  execFileSync(process.execPath,[path.join(__dirname,'build.cjs'),'--check']);
});
test('Browser prüft lokal und verwirft veraltete Vorschau nach Eingabeänderung',()=>{
  const e=browser();
  assert.match(e.summary.textContent,/12 Stück.*Rest 8/);
  for(const scenario of ['lost','conflict','lot','over']){
    e.scenario.value=scenario;e.scenario.fire('change');
    assert.equal(JSON.parse(e.result.textContent).orders[0].remaining,null,scenario);
  }
  e.input.value='{';e.input.fire('input');
  assert.equal(e.result.textContent,'');
  e.check.fire('click');assert.match(e.summary.textContent,/Eingabe prüfen/);
  e.scenario.value='normal';e.reset.fire('click');
  assert.match(e.summary.textContent,/12 Stück.*Rest 8/);
});
test('Keine externen Skripte oder Datenübertragung im Beispiel',()=>{
  assert.doesNotMatch(html,/<script[^>]+src=|\bfetch\s*\(|XMLHttpRequest|localStorage|sessionStorage|sendBeacon/i);
});
