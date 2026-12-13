const test=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');const vm=require('node:vm');const {execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const html=read('auftragsstand.html'),script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
function node(){return {value:'',textContent:'',hidden:false,disabled:true,children:[],events:{},append(x){this.children.push(x);},replaceChildren(){this.children=[];},addEventListener(e,f){this.events[e]=f;}};}
function browser(){const ids=['situation','ergebnis','status','meldungen','fehler','freigabe','umsetzung','eingang','wechsel','pruefen','zuruecksetzen'];const e=Object.fromEntries(ids.map(id=>[id,node()]));const c={document:{getElementById:id=>e[id],createElement:node}};vm.createContext(c);vm.runInContext(script,c,{timeout:1000});return {e,c,click:id=>e[id].events.click()};}
test('Fertigungsvorschau hat keine fremden Assets, Dateneingabe, Netzaufrufe oder Speicherung',()=>{
 assert.ok(script.startsWith(read('auftragsstand/pruefung.cjs').split('\nmodule.exports =')[0]));
 assert.ok(!/<(?:script|iframe)\b[^>]*\bsrc=|<link\b[^>]*\bhref=|type="file"|<form\b/.test(html));
 assert.ok(!/\b(fetch|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|indexedDB)\b|innerHTML|require\(/.test(script));
});
test('Erster Fall trennt freigegebenen empfangenen Stand2 und Mengen aus Stand1',()=>{
 const {e,click}=browser();assert.equal(e.ergebnis.hidden,true);click('pruefen');
 assert.match(e.freigabe.textContent,/Stand 2.*12 Stück/);assert.match(e.umsetzung.textContent,/Empfangen.*noch nicht bestätigt/);
 assert.equal(e.meldungen.children.length,1);assert.match(e.meldungen.children[0].textContent,/Stand 1: 4 gut, 1 Ausschuss/);
 assert.equal(e.ergebnis.hidden,false);
});
test('Alle fünf festen Situationen liefern ihre fachlich unterschiedlichen Ergebnisse',()=>{
 const {e,click}=browser();
 e.situation.value='wiederholung';click('pruefen');assert.equal(e.meldungen.children.length,2);assert.match(e.meldungen.children[1].textContent,/1 identische Wiederholung/);
 e.situation.value='widerspruch';click('pruefen');assert.equal(e.meldungen.children.length,1);assert.match(e.meldungen.children[0].textContent,/Ganze Gruppe zurückgestellt/);
 e.situation.value='unbekannt';click('pruefen');assert.match(e.meldungen.children[0].textContent,/Auftragsstand ist unbekannt/);
 e.situation.value='entwurf';click('pruefen');assert.match(e.freigabe.textContent,/Stand 2/);assert.match(e.eingang.textContent,/Stand 3/);assert.match(e.meldungen.children[0].textContent,/nicht freigegeben/);
});
test('Auswahlwechsel verwirft altes Ergebnis; Reset zeigt keinen alten Stand',()=>{
 const {e,click}=browser();click('pruefen');e.situation.value='unbekannt';e.situation.events.change();
 assert.equal(e.ergebnis.hidden,true);assert.equal(e.meldungen.children.length,0);
 click('pruefen');click('zuruecksetzen');assert.equal(e.situation.value,'wechsel');assert.equal(e.ergebnis.hidden,true);assert.equal(e.meldungen.children.length,0);
});
test('Ungültige Auswahl nach gültigem Ergebnis zeigt keinen Teilstand',()=>{
 const {e,click}=browser();click('pruefen');e.situation.value='fremd';click('pruefen');
 assert.equal(e.ergebnis.hidden,true);assert.equal(e.fehler.hidden,false);assert.equal(e.meldungen.children.length,0);
});
test('Neubau der ausgelieferten Browserdatei ist bytegleich',()=>{
 execFileSync(process.execPath,['tools/build-order-browser.cjs'],{cwd:root});assert.equal(read('auftragsstand.html'),html);
});
