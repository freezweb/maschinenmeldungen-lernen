'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {review}=require('./pruefung.cjs');
const demo=require('./demo.json');
const copy=()=>JSON.parse(JSON.stringify(demo));
test('planned batches keep employee, good quantity and loss; duplicate counted once',()=>{
  const r=review(copy());
  assert.deepEqual(r.batches.map(b=>b.transferPreview),[48500,49000]);
  assert.deepEqual(r.batches.map(b=>b.reportedLoss),[1500,1000]);
  assert.equal(r.batches[0].cards.length,1);
  assert.equal(r.bookingPerformed,false);
});
test('conflicting duplicate holds every affected batch',()=>{
  const d=copy();d.cards.push({...d.cards[0],batch:'FG-B'});
  const r=review(d);
  assert.deepEqual(r.batches.map(b=>b.transferPreview),[0,0]);
  assert.ok(r.review.some(x=>x.reason==='conflicting_id'));
});
test('partial, excessive and unknown reports never create a transfer for that batch',()=>{
  const d=copy();d.cards=d.cards.filter(c=>c.id!=='JC-1');
  assert.equal(review(d).batches[0].transferPreview,0);
  d.cards.push({...demo.cards[0],good:50000,loss:1});
  assert.equal(review(d).batches[0].transferPreview,0);
  d.cards.push({...demo.cards[1],id:'bad',batch:'UNKNOWN'});
  assert.ok(review(d).review.some(x=>x.reason==='invalid_card'));
});
test('multiple cards can split one batch without double counting',()=>{
  const d=copy();d.cards=d.cards.filter(c=>c.id!=='JC-1');
  d.cards.push({...demo.cards[0],good:20000,loss:500},
    {...demo.cards[0],id:'JC-3',employee:'E-3',good:28500,loss:1000});
  assert.equal(review(d).batches[0].transferPreview,48500);
});
test('an unidentified card holds its known batch',()=>{
  const d=copy();d.cards.push({...d.cards[0],id:''});
  assert.equal(review(d).batches[0].transferPreview,0);
});
