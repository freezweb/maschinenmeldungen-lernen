const {test} = require('node:test');
const assert = require('node:assert/strict');
const {review} = require('./pruefung.js');
const factor = (lot, gramsPerPiece, approved=true) => ({lot, gramsPerPiece, approved});
test('uses the approved factor for the requested lot', () => {
  assert.deepEqual(review('CH-A', 40, [factor('CH-A', 250), factor('CH-B', 300)]),
    {state:'calculated', grams:10000});
});
test('never substitutes another lot', () => {
  assert.equal(review('CH-A', 40, [factor('CH-B', 300)]).state, 'missing');
});
test('unapproved factor is not used', () => {
  assert.equal(review('CH-A', 40, [factor('CH-A', 250, false)]).grams, null);
});
test('conflicting approved factors require review', () => {
  assert.deepEqual(review('CH-A', 40, [factor('CH-A', 250), factor('CH-A', 251)]),
    {state:'conflict', grams:null});
});
test('identical repeats do not multiply the quantity', () => {
  assert.equal(review('CH-A', 40, [factor('CH-A', 250), factor('CH-A', 250)]).grams, 10000);
});
test('zero quantity still requires a factor', () => {
  assert.equal(review('CH-A', 0, []).state, 'missing');
  assert.equal(review('CH-A', 0, [factor('CH-A', 250)]).grams, 0);
});
test('invalid input is rejected', () => {
  for (const args of [['',1,[]],['CH-A',-1,[]],['CH-A',1.2,[]],
    ['CH-A',1,[factor('CH-A',0)]],['CH-A',1,[factor('CH-A',1.5)]],
    ['CH-A',1000001,[]],['CH-A',1,[{}]]])
    assert.throws(() => review(...args), /INVALID_INPUT/);
});
