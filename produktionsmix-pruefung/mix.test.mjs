import test from 'node:test';
import assert from 'node:assert/strict';
import { optimize } from './mix.mjs';
import './mix.js';
const products = [
  {min:0,max:10,minutes:20,material:2,margin:30},
  {min:0,max:10,minutes:10,material:3,margin:25}
];
test('both resources constrain the exact integer optimum', () => {
  const {best} = optimize({minutes:100,material:15,products});
  assert.deepEqual(best, {quantities:[4,2],contribution:170,time:100,stock:14});
});
test('time limit can be decisive', () => {
  assert.deepEqual(optimize({minutes:20,material:100,products}).best.quantities,[0,2]);
});
test('mandatory quantities can make the plan infeasible', () => {
  assert.equal(optimize({minutes:10,material:100,products:products.map(p=>({...p,min:1}))}).best,null);
});
test('zero capacity admits only zero production', () => {
  assert.deepEqual(optimize({minutes:0,material:0,products}).best.quantities,[0,0]);
});
test('invalid inputs are rejected', () => {
  for (const minutes of [-1, NaN, 1.5, 1000001])
    assert.throws(()=>optimize({minutes,material:10,products}));
  assert.throws(()=>optimize({minutes:10,material:10,products:[{...products[0],min:11},products[1]]}));
  assert.throws(()=>optimize({minutes:10,material:10,products:[{...products[0],minutes:0},products[1]]}));
});
test('equal contribution prefers lower machine time', () => {
  const p = [{min:0,max:1,minutes:20,material:1,margin:10},
             {min:0,max:1,minutes:10,material:1,margin:10}];
  assert.deepEqual(optimize({minutes:20,material:1,products:p}).best.quantities,[0,1]);
});
test('classic offline script agrees with the module across resource limits', () => {
  for (let minutes=0; minutes<=100; minutes+=5) for (let material=0; material<=20; material++) {
    const input={minutes,material,products};
    assert.deepEqual(globalThis.ProductionMix.optimize(input),optimize(input));
  }
});
