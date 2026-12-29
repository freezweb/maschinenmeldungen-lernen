const {test}=require('node:test');
const assert=require('node:assert/strict');
const {check}=require('./pruefuebergabe.js');
const r={report:'P-1',order:'A-1',lot:'C-1',operation:'O-1',drawing:'Z-2',revision:1,verdict:'pass'};
const run=(machine,erp)=>check({machine,erp});
test('identische Berichte und Wiederholungen',()=>{
  const x=run([r,r],[r])[0];
  assert.equal(x.status,'Daten übereinstimmend');assert.equal(x.duplicates.inspection,1);
});
test('neueste Revision ersetzt den älteren Stand',()=>{
  const newer={...r,revision:2,verdict:'hold'};
  assert.equal(run([newer,r],[r,newer])[0].inspection.verdict,'hold');
});
test('abweichende Charge oder Zeichnung bleibt offen',()=>{
  const x=run([r],[{...r,lot:'C-2',drawing:'Z-1'}])[0];
  assert.equal(x.status,'Klärung');assert.equal(x.issues.length,2);
});
test('fehlender Bericht und Versionslücke',()=>{
  assert.equal(run([r],[])[0].status,'Klärung');
  assert.equal(run([{...r,revision:2}],[r])[0].status,'Klärung');
});
test('widersprüchliche Revision und wechselnde Zuordnung',()=>{
  assert.equal(run([r,{...r,verdict:'fail'}],[r])[0].status,'Klärung');
  assert.equal(run([r,{...r,revision:2,lot:'C-2'}],[r])[0].status,'Klärung');
});
test('ungültige Eingaben werden gestoppt',()=>{
  assert.throws(()=>run([{...r,revision:0}],[r]));
  assert.throws(()=>run([{...r,verdict:'released'}],[r]));
});
