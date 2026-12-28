const test = require('node:test');
const assert = require('node:assert/strict');
const {compress,runs,evaluate,scenario} = require('./logic.cjs');
test('pulse disappears with deadband but raw delay is met', () => {
  const x = evaluate(scenario('pulse'),1,8.5,2,12);
  assert.deepEqual(x.rawAlarms,[{start:6,end:7}]);
  assert.deepEqual(x.keptAlarms,[]);
  assert.equal(x.kept.length,1);
});
test('zero deadband retains all samples', () => {
  const x = evaluate(scenario('pulse'),0,8.5,2,12);
  assert.equal(x.kept.length,12);
  assert.deepEqual(x.rawAlarms,x.keptAlarms);
});
test('sustained step survives compression', () => {
  const x = evaluate(scenario('step'),1,9,2,12);
  assert.deepEqual(x.rawAlarms,[{start:5,end:8}]);
  assert.deepEqual(x.keptAlarms,x.rawAlarms);
});
test('threshold equality and exact delay are included', () => {
  const x = evaluate([{time:0,value:1},{time:2,value:2},{time:4,value:0}],0,2,2,5);
  assert.deepEqual(x.rawAlarms,[{start:4,end:4}]);
});
test('deadband boundary is inclusive and measured from last kept value', () => {
  assert.deepEqual(compress([{time:0,value:0},{time:1,value:0.5},{time:2,value:1}],1).map(x=>x.time),[0,2]);
});
test('continuous duration resets below threshold', () => {
  assert.deepEqual(runs([{time:0,value:2},{time:1,value:0},{time:2,value:2}],2,4),[[0,1],[2,4]]);
});
test('invalid parameters rejected', () => {
  assert.throws(()=>compress(scenario('pulse'),-1));
  assert.throws(()=>evaluate(scenario('pulse'),1,8,-1,12));
});
