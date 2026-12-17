'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const {replay} = require('./ledger.cjs');
const demo = require('./demo.json');
test('partial consumption, linked return and reclassification conserve mass', () => {
  const r = replay(demo);
  assert.deepEqual(r.stock.map(s => s.grams),[3500,2000]);
  assert.equal(r.consumption[0].netGrams,4500);
  assert.equal(r.stock.reduce((a,s)=>a+s.grams,0)+r.consumption[0].netGrams,10000);
  assert.equal(r.journal.length,4);
});
test('replays are idempotent and conflicting ids fail', () => {
  assert.deepEqual(replay([...demo,...demo]),replay(demo));
  assert.throws(()=>replay([...demo,{...demo[1],grams:1}]),/conflicting/);
});
test('returns must reference an earlier consumption and cannot exceed it', () => {
  assert.throws(()=>replay([demo[0],demo[2]]),/return/);
  assert.throws(()=>replay([...demo,{id:'T2',type:'return',consumption:'C1',grams:4501}]),/return/);
});
test('stock cannot go negative or be reclassified into a different lot', () => {
  assert.throws(()=>replay([demo[0],{...demo[1],grams:10001}]),/balance/);
  assert.throws(()=>replay([demo[0],{...demo[3],to:{...demo[3].to,lot:'L2'}}]),/reclassification/);
});
test('quantities must be positive safe integers', () => {
  for (const grams of [0,-1,1.5,Number.MAX_SAFE_INTEGER+1])
    assert.throws(()=>replay([{...demo[0],grams}]),/invalid event/);
});
