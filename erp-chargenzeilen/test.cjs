const {test} = require('node:test');
const assert = require('node:assert/strict');
const {check} = require('./model.js');
const example = () => structuredClone(require('./example.json'));
test('documented rows match', () => assert.equal(check(example()).consistent, true));
test('equal aggregate without references is unresolved', () => {
  const x = example(); x.manufacture = [{id:'M-1', batch:'LOT-A', grams:10000}];
  assert.equal(check(x).consistent, false);
});
test('wrong batch cannot satisfy reference', () => {
  const x = example(); x.manufacture[0].batch = 'LOT-B';
  assert.equal(check(x).consistent, false);
});
test('documented split rows can sum to source', () => {
  const x = example(); x.manufacture[0].grams = 2000;
  x.manufacture.push({id:'M-3',transferRow:'T-1',batch:'LOT-A',grams:4000});
  assert.equal(check(x).consistent, true);
});
test('over allocation is detected', () => {
  const x = example(); x.manufacture[0].grams++;
  assert.equal(check(x).consistent, false);
});
test('duplicate target IDs rejected', () => {
  const x = example(); x.manufacture.push({...x.manufacture[0]});
  assert.throws(() => check(x));
});
test('duplicate source IDs rejected', () => {
  const x = example(); x.transfer.push({...x.transfer[0]});
  assert.throws(() => check(x));
});
test('invalid quantities rejected', () => {
  const x = example(); x.transfer[0].grams = -1;
  assert.throws(() => check(x));
});
test('empty data is not a successful check', () =>
  assert.equal(check({transfer:[],manufacture:[]}).consistent, false));
