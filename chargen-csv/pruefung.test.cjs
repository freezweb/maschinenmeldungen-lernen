'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { analyseCsv, fromCsv, columns } = require('./pruefung.cjs');
const demo = fs.readFileSync(path.join(__dirname, 'demo.csv'), 'utf8');
const ids = rows => rows.map(row => row.id);
test('Vorwärts erreicht beide Lieferungen, rückwärts keinen Schwesterzweig', () => {
  const forward = analyseCsv(demo, 'DEMO-ROH-A', 'vorwaerts');
  assert(ids(forward.bekannte_verwendung).includes('DEMO-LIEFER-01'));
  assert(ids(forward.bekannte_verwendung).includes('DEMO-LIEFER-02'));
  const back = analyseCsv(demo, 'DEMO-LIEFER-01', 'rueckwaerts');
  assert(ids(back.bekannte_herkunft).includes('DEMO-ROH-C'));
  assert(!ids(back.bekannte_herkunft).includes('DEMO-TEIL-02'));
  assert.equal(back.vollstaendigkeit, 'nicht_bewiesen');
});
test('UTF-8-BOM und Windows-Zeilenenden sind zulässig', () => {
  assert.deepEqual(fromCsv('\uFEFF' + demo.replace(/\r?\n/g, '\r\n')), fromCsv(demo));
});
test('Fehlerhafte Kopfzeilen, Fremdkennungen und Duplikate werden abgewiesen', () => {
  assert.throws(() => fromCsv(demo.replace('vorgang;', 'auftrag;')));
  assert.throws(() => fromCsv(demo.replace('DEMO-ROH-A', 'KUNDE-A')));
  assert.throws(() => fromCsv(demo + demo.split('\n')[1] + '\n'));
});
test('Keine erfundenen Kreuzverbindungen bei unvollständigen Paaren', () => {
  const text = columns + '\n' +
    'DEMO-V01;mischen;DEMO-A;material;DEMO-X;zwischenprodukt\n' +
    'DEMO-V01;mischen;DEMO-B;material;DEMO-Y;zwischenprodukt\n';
  assert.throws(() => fromCsv(text), { code: 'unvollstaendige_paarzuordnung' });
});
test('Widersprüchliche Arten und Zyklen werden abgewiesen', () => {
  assert.throws(() => fromCsv(demo.replace('DEMO-MIX-01;zwischenprodukt;DEMO-TEIL-01', 'DEMO-MIX-01;material;DEMO-TEIL-01')));
  const cycle = columns + '\nDEMO-V01;verarbeiten;DEMO-A;material;DEMO-B;material\n' +
    'DEMO-V02;verarbeiten;DEMO-B;material;DEMO-A;material\n';
  assert.throws(() => analyseCsv(cycle, 'DEMO-A'), { code: 'zyklus_in_verknuepfungen' });
});
test('CLI liefert bei Fehler kein Teilergebnis', () => {
  const result = spawnSync(process.execPath, [path.join(__dirname, 'pruefung.cjs'), path.join(__dirname, 'demo.csv'), 'DEMO-UNBEKANNT'], { encoding: 'utf8' });
  assert.equal(result.status, 2);
  assert.equal(result.stdout, '');
  assert.equal(JSON.parse(result.stderr).ergebnis, 'nicht_erstellt');
});
