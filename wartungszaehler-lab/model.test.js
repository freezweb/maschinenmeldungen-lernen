'use strict';
const assert=require('node:assert/strict');
const {simulate}=require('./model.js');
for (const variant of ['duplicate','late','conflict']) {
  const r=simulate(100,variant);
  assert.deepEqual(r.suggestions,[100,200]);
  assert.equal(r.high,205);
  assert.equal(r.rows[2].added,0);
}
assert.equal(simulate(100,'conflict').rows[2].status,'Konflikt zur Prüfung');
assert.equal(simulate(100,'late').rows[2].status,'Verspätet');
assert.deepEqual(simulate(150,'duplicate').suggestions,[150]);
assert.deepEqual(simulate(50,'duplicate').suggestions,[50,100,150,200]);
assert.throws(()=>simulate(0,'duplicate'));
console.log('Maintenance lab assertions passed');
