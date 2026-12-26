const test = require('node:test');
const assert = require('node:assert/strict');
const {calculate} = require('./core.js');
const a = {id:'DEMO-A',quantity:'3,5',price:'0,00'};
const b = {id:'DEMO-B',quantity:'1,5',price:'12,00'};
test('zero price is valid and weights use quantities', () => {
  const r = calculate([a,b], 'kg');
  assert.equal(r.quantity,'5'); assert.equal(r.totalRounded,'18,00'); assert.equal(r.average,'3,6000');
  assert.equal(r.lines[0].exactValue,'0,00');
});
test('order cannot change the total or weighted average', () => {
  const x = calculate([a,b],'kg'), y = calculate([b,a],'kg');
  assert.equal(x.totalExact,y.totalExact); assert.equal(x.average,y.average);
});
test('sum exact line values before rounding cents', () => {
  const r = calculate([{id:'A',quantity:'0.5',price:'0.01'},{id:'B',quantity:'0.5',price:'0.01'}],'kg');
  assert.equal(r.lines[0].exactValue,'0,005'); assert.equal(r.totalRounded,'0,01');
});
test('half-cent rounding is explicit', () => {
  assert.equal(calculate([{id:'A',quantity:'0.5',price:'0.01'}],'kg').totalRounded,'0,01');
});
test('missing, negative, exponent and excessive precision rejected', () => {
  for (const price of ['', '-1','1e2','1.001','NaN']) assert.throws(() => calculate([{...a,price}],'kg'));
  for (const quantity of ['0','-1','1.0001','']) assert.throws(() => calculate([{...a,quantity}],'kg'));
});
test('duplicates, empty sets, invalid units and fractional pieces rejected', () => {
  assert.throws(() => calculate([a,a],'kg')); assert.throws(() => calculate([],'kg'));
  assert.throws(() => calculate([a],'l')); assert.throws(() => calculate([a],'Stück'));
  assert.equal(calculate([{id:'A',quantity:'2',price:'1.25'}],'Stück').totalRounded,'2,50');
});
