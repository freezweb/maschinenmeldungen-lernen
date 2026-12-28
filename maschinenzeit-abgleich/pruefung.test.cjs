const {test} = require('node:test');
const assert = require('node:assert/strict');
const {pruefen} = require('./pruefung.js');
const event = (id, localMs, offsetMinMs, offsetMaxMs) =>
  ({id:'DEMO-' + id, machine:'DEMO-M', localMs, offsetMinMs, offsetMaxMs});
test('clock offsets can reverse the local timestamp order', () => {
  const r = pruefen([event('A',100,0,0), event('B',110,20,20)]);
  assert.deepEqual(r.intervals[1].reference,{earliest:90,latest:90});
  assert.equal(r.comparisons[0].status,'B_VOR_A');
});
test('overlapping and touching intervals do not establish order', () => {
  assert.equal(pruefen([event('A',100,0,10),event('B',110,0,10)]).comparisons[0].status,'REIHENFOLGE_OFFEN');
  assert.equal(pruefen([event('A',100,0,20),event('B',110,0,20)]).comparisons[0].status,'REIHENFOLGE_OFFEN');
});
test('strict separation establishes order and unknown offsets stay unknown', () => {
  const r = pruefen([event('A',100,-2,2),event('B',110,-2,2),event('C',120,null,null)]);
  assert.deepEqual(r.comparisons.map(x=>x.status),['A_VOR_B','OFFSET_UNBEKANNT','OFFSET_UNBEKANNT']);
});
test('reject invalid identifiers, duplicate IDs, bounds and unsafe arithmetic', () => {
  for (const bad of [event('A',1,5,4),event('A',1,null,1),event('A',NaN,0,0),
    event('A',Number.MAX_SAFE_INTEGER,-1,-1),{...event('A',1,0,0),machine:'REAL'}])
    assert.throws(()=>pruefen([bad,event('B',2,0,0)]));
  assert.throws(()=>pruefen([event('A',1,0,0),event('A',2,0,0)]));
  assert.throws(()=>pruefen([]));
  assert.throws(()=>pruefen(Array.from({length:51},(_,i)=>event('X'+i,i,0,0))));
});
