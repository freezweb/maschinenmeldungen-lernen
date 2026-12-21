'use strict';
const test=require('node:test'), assert=require('node:assert/strict');
const evaluate=require('./fluss.js').evaluate;
const sample=require('./beispiel.json');
const fresh=()=>JSON.parse(JSON.stringify(sample));
test('guide: duplicate versus conflicting receipt',()=>{
  const data=fresh();
  assert.equal(evaluate(data).receipts[1].result,'duplicate');
  data.receipts[1].stage='validated';
  assert.equal(evaluate(data).receipts[1].result,'conflict');
});
test('guide: receipt order',()=>{
  const result=evaluate(fresh());
  assert.equal(result.receipts[2].result,'out_of_sequence');
  assert.equal(result.candidates[0].simulatedStage,'applied');
});
test('guide: missing route and added route',()=>{
  const data=fresh();
  assert.equal(evaluate(data).receipts[5].result,'no_candidate');
  data.routes.push({machineId:'M-99',targetId:'ZIEL-01'});
  assert.equal(evaluate(data).receipts[5].result,'received');
});
