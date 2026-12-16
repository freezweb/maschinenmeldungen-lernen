'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { pruefe } = require('./pruefung.cjs');
const demo = require('./demo.json');
const copy = () => structuredClone(demo);

test('Mischung erreicht beide Lieferungen, Zusatzmaterial nur einen Zweig', () => {
  const a = pruefe(copy(), 'DEMO-ROH-A');
  assert.equal(a.vollstaendigkeit, 'nicht_bewiesen');
  assert.equal(a.lieferungen.filter(x => x.einordnung === 'gelieferte_menge_pruefen').length, 1);
  assert.equal(a.lieferungen.filter(x => x.einordnung === 'offene_lieferung_pruefen').length, 1);
  const c = pruefe(copy(), 'DEMO-ROH-C');
  assert.equal(c.lieferungen.find(x => x.id === 'DEMO-LIEFER-01').einordnung, 'gelieferte_menge_pruefen');
  assert.equal(c.lieferungen.find(x => x.id === 'DEMO-LIEFER-02').einordnung, 'verknuepfung_nicht_belegt');
});
test('Offene und unbekannte Lieferung bleiben getrennt', () => {
  const d = copy(); d.lieferstatus = [{ id: 'DEMO-LIEFER-01', status: 'offen' }];
  const r = pruefe(d, 'DEMO-ROH-A').lieferungen;
  assert.equal(r[0].einordnung, 'offene_lieferung_pruefen');
  assert.equal(r[1].einordnung, 'lieferstatus_klaeren');
});
test('Fehlende Beziehung beweist keine Unbetroffenheit', () => {
  const r = pruefe(copy(), 'DEMO-OHNE-VERKNUEPFUNG');
  assert.ok(r.lieferungen.every(x => x.einordnung === 'verknuepfung_nicht_belegt'));
});
test('Doppelte, fremde und ungültige Statuswerte werden verworfen', () => {
  for (const rows of [
    [{ id: 'DEMO-LIEFER-01', status: 'offen' }, { id: 'DEMO-LIEFER-01', status: 'geliefert' }],
    [{ id: 'DEMO-UNBEKANNT', status: 'offen' }],
    [{ id: 'DEMO-LIEFER-01', status: 'freigegeben' }]
  ]) {
    const d = copy(); d.lieferstatus = rows;
    assert.throws(() => pruefe(d, 'DEMO-ROH-A'));
  }
});
test('Zyklen und unbekannte Abfrage werden verworfen', () => {
  const d = copy();
  d.graph.vorgaenge.push({ id: 'DEMO-V06', art: 'verarbeiten', eingang: ['DEMO-NACH-01'], ausgang: ['DEMO-ROH-A'] });
  assert.throws(() => pruefe(d, 'DEMO-ROH-A'));
  assert.throws(() => pruefe(copy(), 'DEMO-FEHLT'));
});
test('CLI liest das Beispiel ohne Änderungen und meldet Fehler ohne Teilergebnis', () => {
  const { spawnSync } = require('node:child_process');
  const fs = require('node:fs');
  const path = require('node:path');
  const file = path.join(__dirname, 'demo.json');
  const before = fs.readFileSync(file);
  const ok = spawnSync(process.execPath, [path.join(__dirname, 'pruefung.cjs'), file, 'DEMO-ROH-C'], { encoding: 'utf8' });
  assert.equal(ok.status, 0);
  assert.equal(JSON.parse(ok.stdout).lieferungen.length, 2);
  assert.deepEqual(fs.readFileSync(file), before);
  const bad = spawnSync(process.execPath, [path.join(__dirname, 'pruefung.cjs'), file, 'DEMO-FEHLT'], { encoding: 'utf8' });
  assert.equal(bad.status, 2);
  assert.equal(bad.stdout, '');
  assert.equal(JSON.parse(bad.stderr).ergebnis, 'nicht_erstellt');
});
