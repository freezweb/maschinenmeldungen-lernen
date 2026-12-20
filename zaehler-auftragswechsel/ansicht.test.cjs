const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const read=name=>fs.readFileSync(path.join(__dirname,name),'utf8');
function node(){return {value:'normal',textContent:'',children:[],events:{},append(x){this.children.push(x);},replaceChildren(){this.children=[];},addEventListener(k,f){this.events[k]=f;}};}
test('Alle vier Browserfälle werden lokal dargestellt',()=>{
  const elements=Object.fromEntries(['mode','readings','results','input-data','input-status','sample','check-input'].map(k=>[k,node()]));
  const context=vm.createContext({document:{getElementById:k=>elements[k],createElement:node}});
  vm.runInContext(read('pruefung.js'),context);vm.runInContext(read('ansicht.js'),context);
  const cells=()=>elements.results.children.map(r=>r.children.map(c=>c.textContent));
  assert.deepEqual(cells(),[['DEMO-A','Zuordenbar','12'],['DEMO-B','Zuordenbar','8']]);
  for(const mode of ['missing','conflict','reset']){
    elements.mode.value=mode;elements.mode.events.change();
    assert.ok(cells().some(r=>r[2]==='Offen'));
  }
});
test('Keine fremden Skripte oder Datenübertragung',()=>{
  const html=read('index.html');
  assert.deepEqual([...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]),['pruefung.js','ansicht.js']);
  assert.ok(!/\b(fetch|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|indexedDB)\b/.test(read('pruefung.js')+read('ansicht.js')));
  assert.match(html,/utm_source=maschinenmeldungen-lernen&amp;utm_medium=lernwerkzeug/);
});

test('Eigene Eingabe und Fehler bleiben lokal sichtbar',()=>{
  const elements=Object.fromEntries(['mode','readings','results','input-data','input-status','sample','check-input'].map(k=>[k,node()]));
  const context=vm.createContext({document:{getElementById:k=>elements[k],createElement:node}});
  vm.runInContext(read('pruefung.js'),context);vm.runInContext(read('ansicht.js'),context);
  elements.sample.events.click();elements['check-input'].events.click();
  assert.match(elements['input-status'].textContent,/abgeschlossen/);
  assert.equal(elements.results.children.length,2);
  elements['input-data'].value='{';elements['check-input'].events.click();
  assert.match(elements['input-status'].textContent,/Ungültiges JSON/);
  assert.equal(elements.results.children.length,0);
});
