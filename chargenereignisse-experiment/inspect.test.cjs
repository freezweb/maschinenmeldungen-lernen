'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {parseCsv,inspectCsv}=require('./inspect.cjs');
const h='art;kennung;maschine;zeit;eingangskennungen\n';
test('Referenzen und fehlende Eingänge',()=>{
  const r=inspectCsv(h+'Eingang;E1;M;1;\nAusgang;A;M;2;E1|E2');
  assert.deepEqual(r.links,[['E1','A']]);assert.equal(r.issues[0].reason,'Eingang fehlt');
});
test('Zeit und Maschine werden getrennt geprüft',()=>{
  const r=inspectCsv(h+'Eingang;E1;M;3;\nEingang;E2;N;1;\nAusgang;A;M;2;E1|E2');
  assert.deepEqual(r.issues.map(x=>x.reason),['Eingang liegt zeitlich nach Ausgang','Maschinenkennung weicht ab']);
});
test('Wiederholung und Widerspruch',()=>{
  assert.equal(inspectCsv(h+'Eingang;E1;M;1;\nEingang;E1;M;1;').duplicates,1);
  assert.throws(()=>inspectCsv(h+'Eingang;E1;M;1;\nEingang;E1;M;2;'),/Widersprüchliche/);
});
test('CSV mit BOM, CRLF und maskierten Trennzeichen',()=>{
  assert.equal(parseCsv('\uFEFF'+h.replace('\n','\r\n')+'Eingang;"E;""1";M;1;')[0].id,'E;"1');
});
test('Fehlerhafte Eingaben werden abgewiesen',()=>{
  for(const s of ['','falsch\nEingang;E;M;1;','Eingang;E;M;NaN;','Eingang;E;M;1;E','Ausgang;A;M;2;E||F','Eingang;"E;M;1;'])
    assert.throws(()=>parseCsv(h+s));
  assert.throws(()=>parseCsv(h+'Eingang;E;M;1;\n'.repeat(1001)));
});
test('Fehlende Referenz bleibt offen',()=>{
  assert.equal(inspectCsv(h+'Ausgang;A;M;2;').issues[0].reason,'Keine Eingangsreferenz angegeben');
});
