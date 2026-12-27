const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { parseCsv, evaluate } = require('./pruefung.js');
const header = 'zeit_ms;maschine;auftrag;anzeige;konfidenz\n';
const run = s => evaluate(parseCsv(header + s));
test('Beispiel zeigt stabile, doppelte, unsichere und neue Auftragswerte', () => {
  const rows = evaluate(parseCsv(fs.readFileSync(__dirname + '/beispiel.csv', 'utf8')));
  assert.deepEqual(rows.map(x => x.status), ['Warten','Warten','Stabil','Doppelt','Prüfen',
    'Warten','Warten','Stabil','Warten','Warten','Stabil','Prüfen']);
  assert.equal(rows[2].value, '00124');
});
test('Geringe Konfidenz unterbricht die Folge', () => {
  assert.deepEqual(run('0;M;A;12;90\n1;M;A;12;30\n2;M;A;12;90\n3;M;A;12;90').map(x => x.status),
    ['Warten','Prüfen','Warten','Warten']);
});
test('Lücken und Auftragswechsel setzen die Stabilität zurück', () => {
  assert.deepEqual(run('0;M;A;1;90\n2000;M;A;1;90\n2001;M;B;1;90\n2002;M;B;1;90').map(x => x.status),
    ['Warten','Warten','Warten','Warten']);
});
test('Maschinen werden getrennt geführt', () => {
  assert.equal(run('0;M1;A;1;90\n0;M2;A;2;90\n1;M1;A;1;90\n2;M1;A;1;90')[3].status, 'Stabil');
});
test('Rückläufige Zeit und ungültige Werte bleiben offen', () => {
  assert.deepEqual(run('10;M;A;12;90\n9;M;A;12;90\n11;M;A;1?;90\n12;M;A;12;101').map(x => x.status),
    ['Warten','Prüfen','Prüfen','Prüfen']);
});
test('CSV unterstützt BOM, CRLF, Anführungszeichen und Dezimalkomma', () => {
  const rows = parseCsv('\uFEFF' + header.replace('\n','\r\n') + '1;"M;1";"A""2";0001;90,5\r\n');
  assert.equal(rows[0].maschine, 'M;1'); assert.equal(rows[0].auftrag, 'A"2');
  assert.equal(evaluate(rows)[0].status, 'Warten');
});
test('Ungültige CSV und Grenzen werden abgewiesen', () => {
  assert.throws(() => parseCsv(header + '1;M;"A;1;90'));
  assert.throws(() => parseCsv(header + '1;M;A;1'));
  assert.throws(() => evaluate([], {stableFrames: 1}));
});
