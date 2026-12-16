const {test}=require('node:test'),assert=require('node:assert/strict');
const {evaluate}=require('./core.cjs'),demo=require('./demo.json');
const copy=()=>structuredClone(demo);
test('Beispiel unterscheidet Wiederholung, neue Revision und Klärung',()=>{
 const r=evaluate(copy());assert.deepEqual(r.results.map(x=>x.state),['wiederholung','bereit','klaeren','klaeren']);
 assert.equal(r.envelopes.length,1);assert.equal(r.envelopes[0].targetId,'MES-01');assert.equal(r.envelopes[0].idempotencyKey,'AU-100@3');
});
test('gleiche Revision mit abweichender Menge blockiert beide',()=>{
 const d=copy();d.orders=[d.orders[1],{...d.orders[1],quantity:25}];
 const r=evaluate(d);assert.ok(r.results.every(x=>x.state==='klaeren'));assert.equal(r.envelopes.length,0);
});
test('identische neue Nachricht nur einmal in Vorschau',()=>{
 const d=copy();d.orders=[d.orders[1],structuredClone(d.orders[1])];const r=evaluate(d);
 assert.deepEqual(r.results.map(x=>x.state),['bereit','wiederholung']);assert.equal(r.envelopes.length,1);
});
test('bekannte Revision mit abweichendem Inhalt wird geklärt',()=>{
 const d=copy();d.orders=[{...d.known[0],quantity:21}];assert.equal(evaluate(d).results[0].state,'klaeren');
});
test('ältere Revision wird zurückgestellt',()=>{
 const d=copy();d.orders=[{...d.known[0],revision:1}];assert.equal(evaluate(d).results[0].state,'klaeren');
});
test('neuere ungeklärte Zielrevision sperrt ältere Vorschau',()=>{
 const d=copy();d.orders=[d.orders[1],{...d.orders[1],revision:4,machineId:'M-99'}];
 const r=evaluate(d);assert.ok(r.results.every(x=>x.state==='klaeren'));assert.equal(r.envelopes.length,0);
});
test('mehrdeutige Maschinenzuordnung wird geklärt',()=>{
 const d=copy();d.routes.push({machineId:'M-01',targetId:'MES-03'});assert.equal(evaluate(d).results[1].state,'klaeren');
});
test('fehlende Pflichtfelder und ungültige Mengen werden abgewiesen',()=>{
 for(const quantity of [0,-1,1.5,'5',Number.MAX_SAFE_INTEGER+1]){
  const d=copy();d.orders=[{...d.orders[1],quantity}];assert.equal(evaluate(d).results[0].state,'klaeren');
 }
 const d=copy();delete d.orders[1].materialLot;assert.equal(evaluate(d).results[1].state,'klaeren');
});
test('Entwurf und falsche Einheit werden nicht freigegeben',()=>{
 const d=copy();d.orders=[{...d.orders[1],status:'entwurf'},{...d.orders[1],unit:'kg'}];assert.equal(evaluate(d).envelopes.length,0);
});
test('widersprüchliche Historie wird nicht verwendet',()=>{
 const d=copy();d.known.push({...d.known[0],quantity:99});assert.throws(()=>evaluate(d),/Widersprüchlicher/);
});
test('ungültige Eingabestruktur wird abgewiesen',()=>assert.throws(()=>evaluate({orders:[]}),/Listen/));
test('Eingaben bleiben unverändert und Zusatzfelder werden nicht ausgegeben',()=>{
 const d=copy();d.orders[1].secret='ignored';const before=JSON.stringify(d),r=evaluate(d);
 assert.equal(JSON.stringify(d),before);assert.equal(Object.hasOwn(r.envelopes[0].order,'secret'),false);
});
test('Browserdatei stimmt mit Quellen überein',()=>{
 require('node:child_process').execFileSync(process.execPath,[require('node:path').join(__dirname,'build.cjs'),'--check']);
});

test('Browser prüft lokal und verwirft veraltete Vorschau nach Eingabeänderung',()=>{
 const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
 const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
 const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
 assert.equal(scripts.length,2);
 const elements={};for(const id of ['input','result','save','check','reset'])
  elements[id]={value:'',textContent:'',disabled:false,addEventListener(n,fn){this[n]=fn;}};
 elements.input.value=JSON.stringify(copy());
 const document={getElementById:id=>elements[id]};
 const ctx=vm.createContext({document});for(const script of scripts)vm.runInContext(script,ctx);
 elements.check.onclick();assert.equal(elements.save.disabled,false);
 assert.equal(JSON.parse(elements.result.textContent)[1].state,'bereit');
 elements.input.value='{}';elements.input.input();assert.equal(elements.save.disabled,true);
 elements.check.onclick();assert.equal(elements.save.disabled,true);
 elements.reset.onclick();assert.equal(elements.input.value,JSON.stringify(copy()));
});
