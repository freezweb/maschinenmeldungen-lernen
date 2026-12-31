const test=require('node:test');const assert=require('node:assert/strict');
const {parseBatchCsv:p}=require('./csv.js');const {trace}=require('./model.js');
const {compareDocumentedQuantities:c}=require('./mengen.js');const {makeTraceReport:r}=require('./report.js');
const h='von;nach;menge;einheit;status;referenz\n';
test('deutsche Spalten, Dezimalkomma und Stück',()=>{let x=p(h+'A;B;1,25;kg;belegt;D1\nB;C;;Stück;offen;');assert.equal(x[0].qty,1.25);assert.equal(x[1].unit,'Stück');assert.deepEqual(trace('A','vor',x).nodes,['A','B']);});
test('deutsche Mengenbilanz und Bericht',()=>{let x=p(h+'A;B;10;kg;belegt;D1\nB;C;8;kg;belegt;D2\nB;D;;kg;offen;');assert.equal(c(x)[0].quantity,'2');let y=r('A','vor',x,trace,c,'local-csv','2026-12-31T12:00:00.000Z');assert.equal(y.openLinks.length,1);assert.ok(!y.documentedNodes.includes('D'));});
test('Zyklen, Duplikate und unbelegte Mengen abweisen',()=>{for(const s of ['A;B;1;kg;belegt;x\nB;A;1;kg;belegt;y','A;B;1;kg;belegt;x\nA;B;1;kg;offen;y','A;B;;kg;belegt;x'])assert.throws(()=>p(h+s));});
test('englisches Format bleibt lesbar',()=>assert.equal(p('from;to;quantity;unit;status;reference\nA;B;1;pcs;documented;x')[0].unit,'Stück'));
