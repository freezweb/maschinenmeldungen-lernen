const assert = require('node:assert/strict');
const {simulate} = require('./queue.js');
const ids = a => a.map(x => x.sequence);
let r=simulate(2,4,true,1);
assert.deepEqual(ids(r.delivered),[3,4]);
assert.deepEqual(ids(r.lost),[1,2]);
r=simulate(2,4,false,1);
assert.deepEqual(ids(r.delivered),[1,4]);
assert.deepEqual(ids(r.lost),[2,3]);
for (const mode of [true,false]) {
  r=simulate(1,4,mode,1);
  assert.deepEqual(ids(r.delivered),[4]);
  assert.equal(r.lost.length,3);
  r=simulate(4,4,mode);
  assert.equal(r.generated,12);
  assert.equal(r.delivered.length,12);
  assert.equal(r.lost.length,0);
  for(let cap=1;cap<=16;cap++)for(let n=1;n<=12;n++){
    r=simulate(cap,n,mode);
    const all=[...ids(r.delivered),...ids(r.lost)].sort((a,b)=>a-b);
    assert.deepEqual(all,Array.from({length:n*3},(_,i)=>i+1));
    assert.ok(r.snapshots.every(s=>s.queued.length<=cap));
  }
}
assert.throws(()=>simulate(0,2,true),RangeError);
assert.throws(()=>simulate(2,1.5,true),RangeError);
assert.throws(()=>simulate(2,2,'yes'),TypeError);
console.log('Queue lab: all tests passed.');
