const test = require('node:test');
const assert = require('node:assert/strict');
const { grams, calculate, kg } = require('./balance.js');

test('decimal inputs are exact integer grams', () => {
  assert.equal(grams('0,001'), 1);
  assert.equal(grams('12.3'), 12300);
  assert.equal(grams('999999,999'), 999999999);
  assert.equal(kg(2400), '2,400');
});
test('separates recorded loss from unexplained remainder', () => {
  assert.deepEqual(calculate({ input: '120', primary: '94,2', secondary: '22,8', loss: '2,4' }),
    { input: 120000, primary: 94200, secondary: 22800, loss: 2400, remainder: 600 });
});
test('balanced and excess outputs remain distinct', () => {
  assert.equal(calculate({ input: '10', primary: '8', secondary: '1', loss: '1' }).remainder, 0);
  assert.equal(calculate({ input: '10', primary: '9', secondary: '2', loss: '0' }).remainder, -1000);
});
test('missing, negative, ambiguous and overprecise values are rejected', () => {
  for (const value of ['', '-1', '1,2345', '1.000,5', '1e3', 'Infinity', '1 kg'])
    assert.throws(() => grams(value));
  assert.throws(() => calculate({ input: '0', primary: '0', secondary: '0', loss: '0' }));
});
