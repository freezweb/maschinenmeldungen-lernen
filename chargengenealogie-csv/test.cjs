'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {parseBatchCsv}=require('./csv.js');
const {trace}=require('./model.js');
const {compareDocumentedQuantities}=require('./mengen.js');
const h='from;to;quantity;unit;status;reference\n';
test('fictional example and backward documented path',()=>{
  const rows=parseBatchCsv(fs.readFileSync(path.join(__dirname,'example.csv'),'utf8'));
  const result=trace('L-01','zurueck',rows);
  assert.ok(result.nodes.includes('R-01'));
  assert.ok(result.unresolved.every(x=>x.state==='offen'));
});
test('BOM, quoted reference, decimal comma and open relationship',()=>{
  const rows=parseBatchCsv('\uFEFF'+h+'A;B;1,25;kg;documented;"ref;""1"""\r\nB;C;;kg;open;\r\n');
  assert.equal(rows[0].qty,1.25);
  assert.equal(rows[0].ref,'ref;"1"');
  assert.equal(rows[1].qty,null);
  assert.deepEqual(trace('A','vor',rows).nodes,['A','B']);
});
test('invalid headers, units, quantities and references are rejected',()=>{
  for(const s of ['bad','A;B;1;ton;documented;x','A;B;0;kg;documented;x',
    'A;B;1;kg;documented;','A;B;1;kg;other;x','A;A;1;kg;documented;x'])
    assert.throws(()=>parseBatchCsv(s==='bad'?s:h+s));
  assert.throws(()=>parseBatchCsv(h+'x'.repeat(262145)));
});
test('duplicate and cyclic documented links are rejected',()=>{
  assert.throws(()=>parseBatchCsv(h+'A;B;1;pcs;documented;x\nA;B;1;pcs;open;y'));
  assert.throws(()=>parseBatchCsv(h+'A;B;1;pcs;documented;x\nB;A;1;pcs;documented;y'));
});
test('quantity checks exclude open links and respect units',()=>{
  const rows=parseBatchCsv(h+'A;B;1.25;kg;documented;x\nB;C;1;kg;documented;y\nB;D;;kg;open;');
  assert.deepEqual(compareDocumentedQuantities(rows),[{node:'B',status:'remaining',quantity:'0.25',unit:'kg'}]);
  rows[1].unit='pcs';
  assert.deepEqual(compareDocumentedQuantities(rows),[{node:'B',status:'mixed'}]);
});
test('malformed quoted fields and unknown trace start are rejected',()=>{
  assert.throws(()=>parseBatchCsv(h+'A;B;1;kg;documented;"x'));
  assert.throws(()=>trace('missing','vor',[]));
});
