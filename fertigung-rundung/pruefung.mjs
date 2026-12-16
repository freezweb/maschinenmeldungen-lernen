import test from 'node:test';
import assert from 'node:assert/strict';

// 1 tick = 0.0001 kg; one stock unit = 0.001 kg = 10 ticks.
const perUnit = 21825n;
function roundToStockUnits(ticks) {
  if (ticks < 0n) throw new RangeError('Negative quantity');
  const whole = ticks / 10n;
  const remainder = ticks % 10n;
  return whole + (remainder > 5n || (remainder === 5n && whole % 2n === 1n) ? 1n : 0n);
}
function cumulative(parts) {
  let completed = 0n, booked = 0n;
  return parts.map(part => {
    if (part <= 0n) throw new RangeError('Quantity must be positive');
    completed += part;
    const target = roundToStockUnits(perUnit * completed);
    const delta = target - booked;
    booked = target;
    return delta;
  });
}
test('half-even ties are explicit', () => {
  assert.equal(roundToStockUnits(21825n), 2182n);
  assert.equal(roundToStockUnits(65475n), 6548n);
});
test('independent rounding can leave a residual', () => {
  assert.equal(roundToStockUnits(2n * perUnit) + roundToStockUnits(perUnit), 6547n);
});
test('cumulative targets preserve the rounded total', () => {
  assert.deepEqual(cumulative([2n, 1n]), [4365n, 2183n]);
  assert.deepEqual(cumulative([1n, 1n, 1n]), [2182n, 2183n, 2183n]);
  assert.equal(cumulative([1n, 1n, 1n]).reduce((a, b) => a + b, 0n), 6548n);
});
test('nonpositive production quantities are rejected', () => {
  assert.throws(() => cumulative([0n]), RangeError);
  assert.throws(() => cumulative([-1n]), RangeError);
});
