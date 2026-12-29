const test = require('node:test');
const assert = require('node:assert/strict');
const {review} = require('./review.js');
const points = ['MENGE_SOLL','AUFTRAG_REF'];
const a = {point:points[0],status:'accepted'};
const b = {point:points[1],status:'accepted'};
test('all reported accepted, physical state remains unknown', () => {
  const r = review(points,[b,a]);
  assert.equal(r.state,'reported_complete');
  assert.equal(r.physicalStateVerified,false); assert.equal(r.automaticRetry,false);
  assert.deepEqual(r.rows.map(x=>x.reason),['accepted','accepted']);
});
test('partial rejection is not a rollback', () => {
  const r=review(points,[a,{...b,status:'rejected'}]);
  assert.equal(r.state,'review_required'); assert.deepEqual(r.rows.map(x=>x.reason),['accepted','rejected']);
});
test('missing response stays unknown', () => {
  assert.equal(review(points,[a]).rows[1].reason,'missing');
});
test('duplicate responses are ambiguous even when identical', () => {
  assert.equal(review(points,[a,b,b]).rows[1].reason,'duplicate');
  assert.equal(review(points,[a,b,{...b,status:'rejected'}]).state,'review_required');
});
test('unexpected response prevents complete classification', () => {
  const r=review(points,[a,b,{point:'FREMD',status:'accepted'}]);
  assert.equal(r.state,'review_required'); assert.deepEqual(r.unexpected,['FREMD']);
});
test('explicit unknown is preserved', () => {
  assert.equal(review(points,[a,{...b,status:'unknown'}]).rows[1].reason,'unknown');
});
test('empty replies do not establish success', () => {
  assert.equal(review(points,[]).state,'review_required');
});
for (const [p,r] of [[[],[]],[['X','X'],[]],[['x'],[]],[['X'],[null]],
  [['X'],[{point:'X',status:'success'}]],[['X'],[{point:'',status:'accepted'}]],
  [Array.from({length:101},(_,i)=>'X'+i),[]],[['X'],Array(201).fill(a)],[null,[]]]) {
  test('invalid input '+JSON.stringify([p,r]).slice(0,65), () => assert.throws(()=>review(p,r),/INVALID_INPUT/));
}
test('review does not mutate supplied data', () => {
  const replies=[a,b]; const before=JSON.stringify([points,replies]); review(points,replies);
  assert.equal(JSON.stringify([points,replies]),before);
});
