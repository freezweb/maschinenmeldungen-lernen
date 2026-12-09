'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { pruefe } = require('./pruefung.cjs');
const demo = JSON.parse(fs.readFileSync(path.join(__dirname, 'demo.json'), 'utf8'));
const erwartet = JSON.parse(fs.readFileSync(path.join(__dirname, 'erwartet.json'), 'utf8'));
const zeile = (revision = 1, menge = 5, extra = {}) => ({ kennzeichnung: 'HYPOTHETISCH', quelle: 'DEMO-QUELLE', kennung: 'DEMO-D01', revision, menge, ...extra });

test('feste acht Zeilen ergeben die unabhängig dokumentierte Vorschau', () => assert.deepEqual(pruefe(demo), erwartet));
test('Eingabe bleibt unverändert und wiederholte Prüfungen gleich', () => {
  const eingabe = structuredClone(demo); const vorher = JSON.stringify(eingabe);
  assert.deepEqual(pruefe(eingabe), pruefe(eingabe)); assert.equal(JSON.stringify(eingabe), vorher);
});
test('umgekehrte Reihenfolge erzeugt dieselben Vorschläge und Sperren', () => assert.deepEqual(pruefe([...demo].reverse()), erwartet));
test('alle sechs Reihenfolgen dreier Revisionen wählen denselben letzten Stand', () => {
  for (const folge of [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]) {
    const r = pruefe(folge.map(n => zeile(n, n * 2)));
    assert.deepEqual(r.vorschlaege, [{ quelle:'DEMO-QUELLE', kennung:'DEMO-D01', revision:3, menge:6 }]); assert.deepEqual(r.klaerfaelle, []);
  }
});
test('Widerspruch einer alten Revision bleibt auch bei neuerer Revision gesperrt', () => {
  const r = pruefe([zeile(2, 8), zeile(1, 5), zeile(1, 6)]);
  assert.equal(r.vorschlaege.length, 0); assert.deepEqual(r.klaerfaelle[0].gruende, ['WIDERSPRUCH_GLEICHE_REVISION']);
});
test('fehlende erste und fehlende mittlere Revision sind Klärfälle', () => {
  for (const folge of [[zeile(2)], [zeile(1), zeile(3)]]) assert.deepEqual(pruefe(folge).klaerfaelle[0].gruende, ['REVISIONSLUECKE']);
});
test('gleiche Kennung in verschiedenen Quellen wird nicht zusammengeführt', () => {
  const r = pruefe([zeile(), zeile(1, 9, {quelle:'DEMO-ANDERS'})]); assert.equal(r.vorschlaege.length, 2); assert.equal(r.identischeWiederholungen, 0);
});
test('mehrere identische Meldungen ergeben nur einen Vorschlag', () => {
  const r = pruefe([zeile(), zeile(), zeile()]); assert.equal(r.vorschlaege.length, 1); assert.equal(r.identischeWiederholungen, 2);
});
test('fehlerhafte Revision oder Menge sperrt die bekannte ganze Kennung', () => {
  for (const x of [zeile('2'),zeile(0),zeile(10001),zeile(1,-1),zeile(1,'5'),zeile(1,NaN),zeile(1,1000001)]) {
    const r = pruefe([zeile(), x]); assert.equal(r.vorschlaege.length, 0); assert.ok(r.klaerfaelle[0].gruende.includes('UNGUELTIGE_ZEILE')); assert.equal(r.fehlerhafteZeilen.length, 1);
  }
});
test('Nullmenge ist ausdrücklich erlaubt', () => assert.equal(pruefe([zeile(1,0)]).vorschlaege[0].menge, 0));
test('Marker und Zusatzfelder sind verpflichtend begrenzt, Zusatzinhalt wird nicht ausgegeben', () => {
  for (const x of [zeile(1,5,{kennzeichnung:'ECHT'}),zeile(1,5,{notiz:'NICHT_AUSGEBEN'})]) {
    const r = pruefe([x]); assert.equal(r.vorschlaege.length, 0); assert.equal(r.fehlerhafteZeilen.length, 1); assert.ok(!JSON.stringify(r).includes('NICHT_AUSGEBEN'));
  }
});
test('unlesbare Kennungen oder Nichtobjekte werden nicht als gültige Meldung verwendet', () => {
  const r = pruefe([null,[],zeile(1,5,{kennung:undefined}),zeile(1,5,{quelle:'KUNDENDATEN_NICHT_AUSGEBEN'})]);
  assert.equal(r.vorschlaege.length,0); assert.equal(r.fehlerhafteZeilen.length,4); assert.ok(!JSON.stringify(r).includes('KUNDENDATEN_NICHT_AUSGEBEN'));
});
test('leere Historie ist eine leere Vorschau, aber andere Wurzeln und übergroße Arrays werden abgewiesen', () => {
  assert.deepEqual(pruefe([]), {modus:'NUR_VORSCHAU',datensaetze:0,identischeWiederholungen:0,vorschlaege:[],klaerfaelle:[],fehlerhafteZeilen:[]});
  for (const x of [null,{},'text',Array(501).fill(zeile())]) assert.throws(() => pruefe(x), TypeError);
});
test('echter Konsolenaufruf entspricht der festen Erwartungsdatei', () => {
  const r = spawnSync(process.execPath, [path.join(__dirname,'pruefung.cjs'),path.join(__dirname,'demo.json')], {encoding:'utf8'});
  assert.equal(r.status,0); assert.equal(r.stderr,''); assert.deepEqual(JSON.parse(r.stdout),erwartet);
});
test('falsche Datei liefert eine begrenzte Fehlermeldung ohne Eingabepfad', () => {
  const r = spawnSync(process.execPath, [path.join(__dirname,'pruefung.cjs'),'NICHT_AUSGEBEN.json'], {encoding:'utf8'});
  assert.equal(r.status,2); assert.equal(r.stdout,''); assert.ok(!r.stderr.includes('NICHT_AUSGEBEN'));
});
test('Hilfe führt keine Eingabeprüfung aus', () => {
  const r = spawnSync(process.execPath, [path.join(__dirname,'pruefung.cjs'),'--help'], {encoding:'utf8'}); assert.equal(r.status,0); assert.match(r.stdout,/Nur erfundene Daten/);
});
test('ungültiges JSON wird ohne Quellinhalt oder Stacktrace abgewiesen', () => {
  const r = spawnSync(process.execPath, [path.join(__dirname,'pruefung.cjs'),__filename], {encoding:'utf8'});
  assert.equal(r.status,2); assert.equal(r.stdout,''); assert.ok(!r.stderr.includes('SyntaxError')); assert.ok(!r.stderr.includes('spawnSync'));
});
test('die dokumentierte Dateigrenze wird am tatsächlichen Dateiaufruf eingehalten', () => {
  const os = require('node:os');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(),'anesda-revision-demo-'));
  const file = path.join(dir,'uebergross.json');
  try {
    fs.writeFileSync(file, ' '.repeat(65537));
    const r = spawnSync(process.execPath, [path.join(__dirname,'pruefung.cjs'),file], {encoding:'utf8'});
    assert.equal(r.status,2); assert.equal(r.stdout,''); assert.ok(!r.stderr.includes(dir));
  } finally { fs.unlinkSync(file); fs.rmdirSync(dir); }
});
