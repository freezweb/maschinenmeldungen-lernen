const test = require('node:test');
const assert = require('node:assert/strict');
const {evaluate, apply} = (() => { const fs=require('node:fs'); const html=fs.readFileSync(__dirname+'/en.html','utf8');
const match=html.match(/<script id="disposition-model">([\s\S]*?)<\/script>/);
if(!match) throw Error('model missing'); const m={exports:{}}; new Function('module',match[1])(m); return m.exports; })();
const sample = {id:'JC-42/Pruefung-1',input:100,good:95,rejected:5,rework:2,hold:2,scrap:1,accepted:0,approved:false};
test('split rejected quantity without treating all as scrap', () => {
  assert.deepEqual(evaluate(sample), {ok:true,released:95,open:4,scrap:1,reason:'Mengen stimmen. Nacharbeit und Sperrmenge bleiben offen.'});
});
test('input conservation', () => assert.equal(evaluate({...sample,good:94}).ok,false));
test('disposition conservation', () => assert.equal(evaluate({...sample,scrap:5}).ok,false));
test('negative and fractional quantities rejected', () => {
  for (const n of [-1, 0.5, NaN, Infinity, '2']) assert.equal(evaluate({...sample,hold:n}).ok,false);
});
test('explicit approval for acceptance under deviation', () => {
  const r={...sample,rework:1,accepted:1};
  assert.equal(evaluate(r).ok,false);
  assert.equal(evaluate({...r,approved:true}).released,96);
});
test('replay has no second effect and conflicting replay is rejected', () => {
  const ledger=new Map();
  assert.equal(apply(ledger,sample).duplicate,false);
  assert.equal(apply(ledger,sample).duplicate,true);
  assert.equal(apply(ledger,{...sample,rework:1,hold:3}).ok,false);
  assert.equal(ledger.size,1);
});
test('invalid input never enters ledger', () => {
  const ledger=new Map();
  assert.equal(apply(ledger,{...sample,id:''}).ok,false);
  assert.equal(apply(ledger,{...sample,rejected:6}).ok,false);
  assert.equal(ledger.size,0);
});
