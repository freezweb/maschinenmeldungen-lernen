const test = require('node:test');
const assert = require('node:assert/strict');
const {LotLedger} = require('./core.js');
const fs = require('node:fs');
const vm = require('node:vm');
function setup() {
  const l = new LotLedger();
  l.apply({id:'E1',kind:'release',lot:'L1',good:8}, 0);
  return l;
}
const reserve = {id:'E2',kind:'reserve',lot:'L1',reservation:'R1',quantity:8};
test('competing reservations cannot reuse the same pieces', () => {
  const l=setup(); l.apply(reserve,1);
  assert.throws(() => l.apply({...reserve,id:'E3',reservation:'R2',quantity:1},2));
  assert.equal(l.available('L1'),0);
});
test('stale version and conflicting ID are rejected, identical replay is harmless', () => {
  const l=setup(); l.apply(reserve,1);
  assert.equal(l.apply({quantity:8,reservation:'R1',lot:'L1',kind:'reserve',id:'E2'},1),'duplicate');
  assert.throws(() => l.apply({...reserve,quantity:7},2));
  assert.throws(() => l.apply({...reserve,id:'E3',reservation:'R2'},1));
});
test('partial completion accounts for scrap and releases unused quantity', () => {
  const l=setup(); l.apply(reserve,1);
  l.apply({id:'E3',kind:'finish',reservation:'R1',good:5,scrap:1},2);
  assert.equal(l.available('L1'),2);
  assert.throws(() => l.apply({id:'E4',kind:'cancel',reservation:'R1'},3));
  assert.throws(() => l.apply({id:'E5',kind:'release',lot:'L1',good:5},3));
});
test('cancel restores only an active reservation', () => {
  const l=setup(); l.apply(reserve,1);
  l.apply({id:'E3',kind:'cancel',reservation:'R1'},2);
  assert.equal(l.available('L1'),8);
  assert.throws(() => l.apply({id:'E4',kind:'cancel',reservation:'R1'},3));
});
test('invalid quantities and over-completion leave the state unchanged', () => {
  const l=setup();
  for (const n of [-1,0,1.5,NaN,Infinity,'3']) assert.throws(() => l.apply({...reserve,quantity:n},1));
  l.apply(reserve,1);
  assert.throws(() => l.apply({id:'E3',kind:'finish',reservation:'R1',good:8,scrap:1},2));
  assert.equal(l.version,2); assert.equal(l.available('L1'),0);
});
test('browser controls reject overbooking, replay and reset locally', () => {
  const ids=['released','quantity','good','scrap','card','release','reserve','finish','cancel','repeat','reset','result','history'];
  const els=Object.fromEntries(ids.map(id => [id,{value:'',textContent:'',get valueAsNumber(){return Number(this.value);}}]));
  const ctx=vm.createContext({document:{getElementById:id=>els[id]},structuredClone});
  vm.runInContext(fs.readFileSync(__dirname+'/core.js','utf8'),ctx);
  vm.runInContext(fs.readFileSync(__dirname+'/ui.js','utf8'),ctx);
  assert.match(els.result.textContent,/Freie Stücke L1: 8/);
  els.reserve.onclick(); assert.match(els.result.textContent,/Freie Stücke L1: 2/);
  els.card.value='R2'; els.reserve.onclick(); assert.match(els.result.textContent,/Abgewiesen/);
  els.repeat.onclick(); assert.match(els.result.textContent,/Wiederholung erkannt/);
  els.reset.onclick(); assert.match(els.result.textContent,/Freie Stücke L1: 8/);
});
