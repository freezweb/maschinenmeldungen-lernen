const test = require('node:test');
const assert = require('node:assert/strict');
const {evaluate, isCurrent} = require('./model.js');
const base = {targetReadable:true, targetActual:120, targetReserved:20, targetMinimum:200, sourceAvailable:70};
test('separates free stock, shortage and source limit', () => {
  assert.deepEqual(evaluate(base), {state:'estimate',free:100,shortage:100,candidate:70,uncovered:30});
});
test('unreadable target yields no quantity, including zero', () => {
  assert.deepEqual(evaluate({...base,targetReadable:false}), {state:'unavailable'});
});
test('real zero remains a valid stock value', () => {
  assert.equal(evaluate({...base,targetActual:0,targetReserved:0}).shortage,200);
});
test('adequate target needs no transfer', () => {
  assert.equal(evaluate({...base,targetActual:300}).candidate,0);
});
test('invalid quantities are rejected', () => {
  for (const n of [-1, 0.5, NaN, undefined]) assert.equal(evaluate({...base,targetActual:n}).state,'invalid');
});
test('late response for previous target is ignored', () => {
  assert.equal(isCurrent(3,4),false);
  assert.equal(isCurrent(4,4),true);
});
