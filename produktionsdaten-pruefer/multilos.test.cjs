'use strict';
const test=require('node:test'), assert=require('node:assert/strict');
const fs=require('node:fs'), path=require('node:path'), vm=require('node:vm');
const dir=__dirname;
const implementations=[['Konsole',require('./pruefung.cjs').validate]];
for(const file of ['index.html','index.en.html']){
 const html=fs.readFileSync(path.join(dir,file),'utf8');
 const start=html.indexOf('const schema='), end=html.indexOf('const sample=');
 assert.ok(start>=0&&end>start);
 implementations.push([file,vm.runInNewContext(html.slice(start,end)+'\nvalidate')]);
}
const input={
 orders:'auftrag;artikel;sollmenge;einheit;arbeitsgang\nA;X;100;Stück;G\nB;Y;20;Stück;H',
 uses:'ereignis;auftrag;fertigungslos;materialcharge;menge;einheit\nE1;A;F1;M1;60;Stück\nE2;A;F2;M2;40;Stück\nE3;B;F3;M3;20;Stück',
 ships:'lieferung;auftrag;fertigungslos;menge;einheit\nL1;A;F1;60;Stück\nL1;A;F2;40;Stück\nL1;B;F3;20;Stück'
};
for(const [name,validate] of implementations){
 test(name+': eine Lieferung mit mehreren Losen und Aufträgen',()=>{
  const result=validate(input);
  assert.equal(result.errors.length,0);
  assert.equal(result.balances.length,2);
  assert.equal(result.balances[0].geliefert,'100');
  assert.equal(result.balances[1].geliefert,'20');
  assert.ok(result.balances.every(b=>b.complete));
 });
 test(name+': doppelte Kombination bleibt ein Fehler',()=>{
  const result=validate({...input,ships:input.ships+'\nL1;A;F1;60;Stück'});
  assert.ok(result.errors.length>0);
 });
 test(name+': falscher Losbezug bleibt ein Fehler',()=>{
  const result=validate({...input,ships:input.ships.replace('L1;B;F3','L1;B;F2')});
  assert.ok(result.errors.length>0);
 });
 test(name+': Mengenüberschreitung bleibt ein Fehler',()=>{
  const result=validate({...input,ships:input.ships.replace('F2;40','F2;41')});
  assert.ok(result.errors.length>0);
 });
}
