'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const {parseCsv}=require('./csv.cjs'),{analyse}=require('./pruefung.cjs');
const csv=fs.readFileSync(require.resolve('./demo.csv'),'utf8');
test('Vorlage ergibt exakt das geprüfte JSON-Beispiel',()=>{
  const parsed=parseCsv(csv);
  assert.deepEqual(parsed,require('./demo.json'));
  assert.deepEqual(analyse(parsed),analyse(require('./demo.json')));
});
test('UTF-8-BOM und Windows-Zeilenenden sind zulässig',()=>{
  assert.deepEqual(parseCsv('\uFEFF'+csv.replace(/\n/g,'\r\n')),require('./demo.json'));
});
test('Dezimaltext mit Komma bleibt exakt',()=>{
  assert.equal(parseCsv(csv).vorgaenge[5].ausgang[0].menge,'6.5');
});
test('Falsche Spalten, Zitate, Referenzen und Größen werden abgewiesen',()=>{
  for(const bad of [
    csv.replace('typ;id;art','typ;art;id'),
    csv.replace('charge;DEMO-ROH-A','charge;"DEMO-ROH-A'),
    csv+'bewegung;;;;;DEMO-FEHLT;eingang;DEMO-ROH-A;1;\n',
    csv.replace(';6,5;',';6,5,0;'),
    csv+'x'.repeat(131073),
    csv.replace('vorgang;DEMO-V01','vorgang;DEMO-V02')
  ])assert.throws(()=>parseCsv(bad),/csv_ungueltig/);
});
test('CSV übernimmt keine fachlich ungültigen Bewegungen',()=>{
  const invalid=parseCsv(csv.replace(';6,5;',';7;'));
  assert.throws(()=>analyse(invalid),/mengenbilanz_widerspruechlich/);
});
