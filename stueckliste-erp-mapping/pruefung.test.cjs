const test=require('node:test');
const assert=require('node:assert/strict');
const {review,example,exampleMappings}=require('./pruefung.js');
const copy=x=>JSON.parse(JSON.stringify(x));
test('wiederholte Pfade und exakte Umrechnung',()=>{
  const r=review(example,exampleMappings);
  assert.equal(r.readyForReview,true);
  assert.deepEqual(r.rows.filter(x=>x.revision==='ROHR-C').map(x=>[x.path,x.sourceQuantity,x.targetQuantity]),
    [[['10','20'],'5','0.005'],[['30','20'],'2.5','0.0025']]);
  assert.equal(r.totals.find(x=>x.code==='ERP-C').quantity,'0.0075');
});
test('fehlende Zuordnung bleibt auf beiden Pfaden offen',()=>{
  const m=copy(exampleMappings); delete m['ROHR-C'];
  const r=review(example,m);
  assert.equal(r.readyForReview,false);
  assert.equal(r.findings.length,4);
  assert.equal(new Set(r.findings.map(x=>x.path.join('/'))).size,2);
  assert.equal(r.rows.filter(x=>x.revision==='ROHR-C'&&x.targetQuantity===null).length,2);
  assert.equal(r.totals.some(x=>x.code==='ERP-C'),false);
});
test('doppelte Zielartikel und fehlerhafte Faktoren',()=>{
  const m=copy(exampleMappings); m['ROHR-C'].code='erp-b';
  assert.equal(review(example,m).readyForReview,false);
  m['ROHR-C'].code='ERP-C'; m['ROHR-C'].factor='-1';
  assert.equal(review(example,m).readyForReview,false);
  m['ROHR-C'].factor='0.001'; m['MOD-B'].factor='2';
  assert.equal(review(example,m).readyForReview,false);
});
test('Zyklen und doppelte Positionen werden abgewiesen',()=>{
  const a=copy(example); a.children[0].children[0].revision='BAU-A';
  assert.throws(()=>review(a,exampleMappings),/Zyklus/);
  const b=copy(example); b.children[1].position='10';
  assert.throws(()=>review(b,exampleMappings),/doppelt/);
});
test('Eingaben bleiben unverändert',()=>{
  const a=copy(example),m=copy(exampleMappings), before=JSON.stringify([a,m]);
  review(a,m); assert.equal(JSON.stringify([a,m]),before);
});
