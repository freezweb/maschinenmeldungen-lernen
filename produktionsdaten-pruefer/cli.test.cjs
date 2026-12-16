'use strict';
const test=require('node:test'), assert=require('node:assert/strict');
const fs=require('node:fs'), path=require('node:path'), cp=require('node:child_process');
const dir=__dirname, cli=path.join(dir,'cli.cjs');
const names=['auftraege','verwendungen','lieferungen'].map(n=>path.join(dir,'anesda-nord-beispiel-'+n+'.csv'));
function run(args){return cp.spawnSync(process.execPath,[cli,...args],{encoding:'utf8'});}
test('Beispiel und Chargenauswahl',()=>{
 const r=run([...names,'--charge','MAT-01']);assert.equal(r.status,0);
 const report=JSON.parse(r.stdout);assert.deepEqual(report.errors,[]);
 assert.equal(report.trace.uses.length,1);assert.equal(report.trace.shipments.length,2);
 assert.match(report.trace.limitation,/nicht belegt/);
});
test('Auftragsauswahl und Standardausgabe',()=>{
 const r=run([...names,'--auftrag','AU-1002']);assert.equal(r.status,0);
 assert.equal(JSON.parse(r.stdout).trace.uses.length,1);
 const plain=run(names);assert.equal(plain.status,0);assert.equal(JSON.parse(plain.stdout).trace,undefined);
});
test('Fehlerhafte Aufrufe liefern keinen Teilbericht',()=>{
 for(const args of [[],[...names,'--unbekannt','x'],[...names.slice(0,2),'nicht-vorhanden.csv']]){
  const r=run(args);assert.equal(r.status,2);assert.equal(r.stdout,'');
 }
});
test('Regeln erkennen falsche Mengen und Beziehungen',()=>{
 const {validate}=require('./pruefung.cjs');
 const input=Object.fromEntries(['orders','uses','ships'].map((k,i)=>[k,fs.readFileSync(names[i],'utf8')]));
 assert.deepEqual(validate(input).errors,[]);
 assert.ok(validate({...input,ships:input.ships.replace('AU-1001','AU-9999')}).errors.length);
 assert.ok(validate({...input,ships:input.ships.replace('70;Stück','700;Stück')}).errors.length);
});
