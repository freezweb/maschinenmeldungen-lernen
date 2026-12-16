const test = require('node:test');
const assert = require('node:assert/strict');
const {pruefe} = require('./pruefung.cjs');
const demo = require('./demo.json');
const copy = () => structuredClone(demo);

test('Ketten und Storno bleiben nachvollziehbar', () => {
  const input = copy(), before = structuredClone(input), r = pruefe(input);
  assert.deepEqual(input,before);
  assert.equal(r.original.orders[0].actual,29700);
  assert.equal(r.effective.orders[0].actual,29800);
  assert.equal(r.effective.orders[1].actual,null);
  assert.equal(r.effective.pools[0].remaining,60200);
  assert.equal(r.audit[0].chain.length,2);
});
test('Wiederholungen zählen einmal', () => {
  const i=copy(); i.corrections.push(i.corrections[0]); i.events.push(i.events[1]);
  assert.deepEqual(pruefe(i),pruefe(demo));
});
test('Null ist eine Meldung und kein Storno', () => {
  const i=copy(); i.corrections[2].qty=0;
  assert.equal(pruefe(i).effective.orders[1].actual,0);
});
test('Widerspruch, Verzweigung und unbekanntes Ziel stoppen', () => {
  for (const c of [
    {id:'K-1',replaces:'V-1',qty:1},
    {id:'K-4',replaces:'V-1',qty:1},
    {id:'K-4',replaces:'missing',qty:1},
    {id:'K-4',replaces:'T-1',qty:1},
    {id:'V-1',replaces:'V-2',qty:1},
    {id:'K-4',replaces:'V-2',qty:-1}
  ]) {
    const i=copy(); i.corrections.push(c); assert.throws(()=>pruefe(i));
  }
});
test('Zyklen werden abgewiesen', () => {
  const i=copy(); i.corrections.push({id:'X',replaces:'Y',qty:1},{id:'Y',replaces:'X',qty:2});
  assert.throws(()=>pruefe(i),/Zyklische/);
});
test('Reihenfolge der Korrekturen beeinflusst Ergebnis nicht', () => {
  const i=copy(); i.corrections.reverse(); assert.deepEqual(pruefe(i),pruefe(demo));
});
