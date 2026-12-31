'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {makeTraceReport}=require('./report.js');
const {parseBatchCsv}=require('./csv.js');
const {trace}=require('./model.js');
const {compareDocumentedQuantities}=require('./mengen.js');
const rows=parseBatchCsv('from;to;quantity;unit;status;reference\nA;B;10;kg;documented;r1\nB;C;8;kg;documented;r2\nB;D;;kg;open;r3\nX;Y;2;kg;documented;r4\nY;Z;3;kg;documented;r5\n');
const stamp='2026-12-31T14:00:00.000Z';
test('report scopes links and comparisons to the selected documented trace',()=>{
 const r=makeTraceReport('B','zurueck',rows,trace,compareDocumentedQuantities,'local-csv',stamp);
 assert.deepEqual(r.documentedNodes,['B','A']);
 assert.equal(r.documentedLinks.length,1);
 assert.deepEqual(r.quantityComparisons,[{node:'B',status:'remaining',quantity:'2',unit:'kg'}]);
 assert.equal(r.openLinks.length,0);
 assert.equal(r.source,'local-csv');
 assert.equal(r.format,'anesda-batch-trace-report/1');
});
test('forward report includes open links without traversing them',()=>{
 const r=makeTraceReport('A','vor',rows,trace,compareDocumentedQuantities,'fictional-example',stamp);
 assert.deepEqual(r.documentedNodes,['A','B','C']);
 assert.equal(r.openLinks[0].to,'D');
 assert.ok(!r.documentedNodes.includes('D'));
 assert.ok(!r.quantityComparisons.some(x=>x.node==='Y'));
});
test('invalid report context is rejected',()=>{
 assert.throws(()=>makeTraceReport('A','vor',rows,trace,compareDocumentedQuantities,'unknown',stamp));
 assert.throws(()=>makeTraceReport('A','vor',rows,trace,compareDocumentedQuantities,'local-csv','yesterday'));
 assert.throws(()=>makeTraceReport('missing','vor',rows,trace,compareDocumentedQuantities,'local-csv',stamp));
});
