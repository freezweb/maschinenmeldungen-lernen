'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {pruefe}=require('../verbrauchskorrektur/pruefung.cjs');
const demo=JSON.parse(fs.readFileSync(require.resolve('../verbrauchskorrektur/demo.json'),'utf8'));
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
test('Inquiry link has a fixed charge context and no example data',()=>{
 const links=[...html.matchAll(/href="([^"]+)"/g)].map(m=>m[1].replace(/&amp;/g,'&'));
 const urls=links.filter(x=>x.startsWith('https://anesda-nord.de/projektanfrage?')).map(x=>new URL(x));
 assert.equal(urls.length,1);
 assert.deepEqual(Object.fromEntries(urls[0].searchParams),{
  thema:'software',beispiel:'charge',utm_source:'maschinenmeldungen-lernen',
  utm_medium:'lernwerkzeug',utm_campaign:'verbrauchskorrektur-browser'
 });
 assert.equal(urls[0].hash,'');
});
function context(){
 const els=Object.fromEntries(['scenario','records','result','reset'].map(k=>[k,{value:k==='scenario'?'corrected':'',textContent:'',addEventListener(){}}]));
 const ctx=vm.createContext({document:{getElementById:k=>els[k]}});
 vm.runInContext(script,ctx);return {ctx,els};
}
test('Browser core equals the existing offline checker',()=>{
 const {ctx}=context();
 const result=vm.runInContext('JSON.stringify(pruefe(demo))',ctx);
 assert.deepEqual(JSON.parse(result),pruefe(demo));
});
test('Correction and cancellation produce the effective balance',()=>{
 const {els}=context();assert.match(els.result.textContent,/Wirksamer Rest: 60200 g/);
});
test('Identical repeats do not change the balance',()=>{
 const {ctx}=context();
 const result=vm.runInContext("JSON.stringify(pruefe(fixtureFor('replay')))",ctx);
 assert.deepEqual(JSON.parse(result),pruefe(demo));
});
for(const mode of ['conflict','missing'])test(mode+' is rejected',()=>{
 const {ctx}=context();assert.throws(()=>vm.runInContext("pruefe(fixtureFor('"+mode+"'))",ctx));
});
test('Original scenario preserves original consumption',()=>{
 const {ctx}=context();const r=JSON.parse(vm.runInContext("JSON.stringify(pruefe(fixtureFor('original')))",ctx));
 assert.deepEqual(r.original,r.effective);
});
