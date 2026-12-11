'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { analyse, Eingabefehler, MAX_BYTES } = require('./pruefung.cjs');
const demo = require('./demo.json');
const clone = value => JSON.parse(JSON.stringify(value));
const err = (data, code) => assert.throws(() => analyse(data), e => e instanceof Eingabefehler && e.code === code);

test('Handrechnung: 12 kg Eingang = 10,5 kg Lieferung + 0,5 kg Ausschuss + 1 kg Rest', () => {
  const r = analyse(demo);
  assert.deepEqual(r.einheiten, [{ einheit: 'kg', angegebener_eingang: '12.000',
    zugeordnete_lieferungen: '10.500', angegebener_ausschuss: '0.500', rechnerisch_unverwendet: '1.000' }]);
  const rows = new Map(r.chargen_bilanz.map(row => [row.id, row]));
  assert.equal(rows.get('DEMO-ROH-C').rechnerische_differenz, '1.000');
  assert.equal(rows.get('DEMO-MIX-01').rechnerische_differenz, '0.000');
  assert.equal(rows.get('DEMO-LIEFER-01').rechnerische_differenz, '6.500');
  assert.equal(r.vollstaendigkeit, 'nicht_bewiesen');
  assert.equal(Object.hasOwn(r, 'nachverfolgung'), false);
});

test('Zusatzmaterial C führt nur zur Nacharbeit und ihrer Lieferung', () => {
  const r = analyse(demo, 'DEMO-ROH-C');
  assert.deepEqual(r.nachverfolgung.bekannte_verwendung.map(x => x.id), ['DEMO-LIEFER-01', 'DEMO-NACH-01']);
});
test('Zweiter Lieferzweig führt rückwärts zu A und B, nicht zu C oder dem Schwesterzweig', () => {
  const r = analyse(demo, 'DEMO-LIEFER-02');
  assert.deepEqual(r.nachverfolgung.bekannte_herkunft.map(x => x.id), ['DEMO-MIX-01', 'DEMO-ROH-A', 'DEMO-ROH-B', 'DEMO-TEIL-02']);
});
test('Angegebene Folge, nicht die Dateisortierung, bestimmt die Bewegungsreihenfolge', () => {
  const d = clone(demo); d.chargen.reverse(); d.vorgaenge.reverse();
  for (const op of d.vorgaenge) { op.eingang.reverse(); op.ausgang.reverse(); }
  assert.deepEqual(analyse(d, 'DEMO-ROH-A'), analyse(demo, 'DEMO-ROH-A'));
});
test('Keine Veränderung der Eingabe oder Kopplung zwischen Aufrufen', () => {
  const d = clone(demo), before = JSON.stringify(d), r = analyse(d);
  r.chargen_bilanz.pop(); r.einheiten[0].angegebener_eingang = '999';
  assert.equal(JSON.stringify(d), before); assert.equal(analyse(d).chargen_bilanz.length, 9);
  assert.equal(analyse(d).einheiten[0].angegebener_eingang, '12.000');
});

function small(unit = 'kg', a = '0.1', b = '0.2', sum = '0.3') {
  return { kind: 'HYPOTHETISCH', chargen: ['A', 'B', 'C'].map(x => ({ id: 'DEMO-'+x, art: 'material', einheit: unit })),
    vorgaenge: [
      { id: 'DEMO-V1', folge: 1, art: 'eingang', eingang: [], ausgang: [{ charge: 'DEMO-A', menge: a }], ausschuss: '0' },
      { id: 'DEMO-V2', folge: 2, art: 'eingang', eingang: [], ausgang: [{ charge: 'DEMO-B', menge: b }], ausschuss: '0' },
      { id: 'DEMO-V3', folge: 3, art: 'mischen', eingang: [{ charge: 'DEMO-A', menge: a }, { charge: 'DEMO-B', menge: b }], ausgang: [{ charge: 'DEMO-C', menge: sum }], ausschuss: '0' },
    ] };
}
test('Dezimalmengen 0,1 + 0,2 werden exakt bilanziert, ohne Gleitkommatoleranz', () => {
  assert.equal(analyse(small()).einheiten[0].rechnerisch_unverwendet, '0.300');
  assert.equal(analyse(small('kg', '0.001', '0.002', '0.003')).einheiten[0].angegebener_eingang, '0.003');
});
test('Ganze Stückzahlen und kg bleiben auch in unabhängigen Abläufen getrennt', () => {
  const a = small(), b = small('Stk', '2', '3', '5');
  for (const row of b.chargen) row.id += '-STK';
  for (const op of b.vorgaenge) { op.id += '-STK'; op.folge += 10; for (const ref of [...op.eingang, ...op.ausgang]) ref.charge += '-STK'; }
  const r = analyse({ kind: 'HYPOTHETISCH', chargen: [...a.chargen, ...b.chargen], vorgaenge: [...a.vorgaenge, ...b.vorgaenge] });
  assert.deepEqual(r.einheiten.map(x => [x.einheit, x.rechnerisch_unverwendet]), [['Stk', '5'], ['kg', '0.300']]);
});
test('Hohe zulässige Mengen bleiben exakt', () => {
  assert.equal(analyse(small('kg', '499999999.999', '499999999.999', '999999999.998')).einheiten[0].angegebener_eingang, '999999999.998');
});
test('Lücken in Folgenummern sind keine erfundene fehlende Bewegung', () => {
  const d = clone(demo); for (const op of d.vorgaenge) op.folge *= 10;
  assert.deepEqual(analyse(d), analyse(demo));
});

const mutations = [
  ['Fremdes Top-Level-Feld', d => d.kunde = 'nicht_ausgeben', 'struktur_ungueltig'],
  ['Fehlender Fiktivmarker', d => d.kind = 'ECHT', 'hypothetisch_marker_erforderlich'],
  ['Mehr als 200 Chargen', d => d.chargen = Array(201).fill(d.chargen[0]), 'liste_ungueltig'],
  ['Leere Bewegungsmenge', d => d.vorgaenge = [], 'liste_ungueltig'],
  ['Fremde Kennung', d => d.chargen[0].id = 'ECHTE-CHARGE', 'demo_kennung_erforderlich'],
  ['Kennung mit Zeilenumbruch', d => d.chargen[0].id += '\n', 'demo_kennung_erforderlich'],
  ['Doppelte Charge', d => d.chargen.push(clone(d.chargen[0])), 'doppelte_chargenkennung'],
  ['Unbekannte Einheit', d => d.chargen[0].einheit = 'g', 'einheit_ungueltig'],
  ['Doppelter Bewegungsbeleg wird nicht nochmals gezählt', d => d.vorgaenge.push(clone(d.vorgaenge[0])), 'doppelte_vorgangskennung'],
  ['Doppelte Folge', d => d.vorgaenge[1].folge = 1, 'doppelte_folge'],
  ['Gebrochene Folge', d => d.vorgaenge[0].folge = 0.5, 'folge_ungueltig'],
  ['Unbekannte Referenz', d => d.vorgaenge[0].ausgang[0].charge = 'DEMO-FEHLT', 'unbekannte_chargenreferenz'],
  ['Unverbundene deklarierte Charge', d => d.chargen.push({ id: 'DEMO-FEHLT', art: 'material', einheit: 'kg' }), 'chargenursprung_fehlt'],
  ['Doppelte Eingangsreferenz', d => d.vorgaenge[3].eingang.push(clone(d.vorgaenge[3].eingang[0])), 'doppelte_verknuepfung'],
  ['Doppelte Ausgangsreferenz', d => d.vorgaenge[4].ausgang.push(clone(d.vorgaenge[4].ausgang[0])), 'doppelte_verknuepfung'],
  ['Zweiter Ursprung trotz neuer Belegkennung', d => d.vorgaenge.push({ ...clone(d.vorgaenge[0]), id: 'DEMO-NEU', folge: 20 }), 'mehrdeutiger_ursprung'],
  ['Menge als Zahl statt Dezimaltext', d => d.vorgaenge[0].ausgang[0].menge = 6, 'mengenformat_ungueltig'],
  ['Negative Menge', d => d.vorgaenge[0].ausgang[0].menge = '-6', 'mengenformat_ungueltig'],
  ['Nullbewegung', d => d.vorgaenge[0].ausgang[0].menge = '0', 'positive_menge_erforderlich'],
  ['Kommaschreibweise', d => d.vorgaenge[0].ausgang[0].menge = '6,0', 'mengenformat_ungueltig'],
  ['Exponentialschreibweise', d => d.vorgaenge[0].ausgang[0].menge = '6e0', 'mengenformat_ungueltig'],
  ['Zu viele Nachkommastellen', d => d.vorgaenge[0].ausgang[0].menge = '6.0001', 'mengenformat_ungueltig'],
  ['Menge mit finalem Zeilenumbruch', d => d.vorgaenge[0].ausgang[0].menge = '6\n', 'mengenformat_ungueltig'],
  ['Implizite Umrechnung kg zu Stück', d => d.chargen[3].einheit = 'Stk', 'einheiten_nicht_vereinbar'],
  ['Mehr Ausgang als Eingang', d => d.vorgaenge[3].ausgang[0].menge = '11', 'mengenbilanz_widerspruechlich'],
  ['Nicht ausgewiesener Verlust', d => d.vorgaenge[5].ausschuss = '0', 'mengenbilanz_widerspruechlich'],
  ['Verbrauch über vorhandenem Rest bei korrekter Einzelsumme', d => { d.vorgaenge[5].eingang[1].menge = '3'; d.vorgaenge[5].ausgang[0].menge = '8.5'; }, 'mengenbestand_unzureichend'],
  ['Verbrauch vor Zugang', d => d.vorgaenge[0].folge = 20, 'mengenbestand_unzureichend'],
  ['Selbstbezug ohne neue Chargenkennung', d => d.vorgaenge[3].ausgang[0].charge = 'DEMO-ROH-A', 'gleiche_ein_und_ausgangscharge'],
  ['Lieferung als Prozessausgang', d => d.chargen[3].art = 'lieferung', 'lieferungsart_ungueltig'],
  ['Lieferung mit Ausschuss', d => { d.vorgaenge[6].ausgang[0].menge = '6'; d.vorgaenge[6].ausschuss = '0.5'; }, 'lieferform_ungueltig'],
  ['Wareneingang mit Ausschuss', d => d.vorgaenge[0].ausschuss = '1', 'wareneingang_ungueltig'],
];
for (const [label, mutate, code] of mutations) test(label, () => { const d = clone(demo); mutate(d); err(d, code); });
test('Stückmengen werden weder gerundet noch aus kg umgerechnet', () => err(small('Stk', '1.5', '2', '3.5'), 'stueckzahl_muss_ganz_sein'));
test('Eine Teilung braucht mehrere tatsächliche Ausgänge, nicht nur einen anderen Namen', () => {
  const d = small(); d.vorgaenge[2].art = 'teilen'; err(d, 'teilform_ungueltig');
});
test('Eine Mischung braucht mehrere tatsächliche Eingänge', () => {
  const d = small(); d.vorgaenge[2].eingang.pop(); d.vorgaenge[2].ausgang[0].menge = '0.1';
  err(d, 'mischform_ungueltig');
});
test('Eine bereits ausgelieferte Menge kann nicht als interner Bestand weiterverarbeitet werden', () => {
  const d = clone(demo); d.chargen.push({ id: 'DEMO-ZURUECK', art: 'material', einheit: 'kg' });
  d.vorgaenge.push({ id: 'DEMO-V09', folge: 9, art: 'verarbeiten', eingang: [{ charge: 'DEMO-LIEFER-01', menge: '1' }], ausgang: [{ charge: 'DEMO-ZURUECK', menge: '1' }], ausschuss: '0' });
  err(d, 'lieferung_ist_endpunkt');
});
test('Unbekannte Anfrage hat kein teilweises Ergebnis', () => assert.throws(() => analyse(demo, 'DEMO-FEHLT'), e => e.code === 'unbekannte_abfragekennung'));

test('CLI: Erfolg, widersprüchliche Daten, ungültiges UTF-8 und Dateigrenze', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'anesda-bilanz-'));
  const file = path.join(dir, 'daten.json'), cli = path.join(__dirname, 'pruefung.cjs');
  try {
    fs.writeFileSync(file, JSON.stringify(demo));
    let r = spawnSync(process.execPath, [cli, file, 'DEMO-ROH-C'], { encoding: 'utf8' });
    assert.equal(r.status, 0); assert.equal(r.stderr, ''); assert.equal(JSON.parse(r.stdout).einheiten[0].rechnerisch_unverwendet, '1.000');
    const d = clone(demo); d.vorgaenge[3].ausgang[0].menge = '11'; fs.writeFileSync(file, JSON.stringify(d));
    r = spawnSync(process.execPath, [cli, file], { encoding: 'utf8' }); assert.equal(r.status, 2); assert.equal(r.stdout, '');
    assert.deepEqual(JSON.parse(r.stderr), { fehler: 'mengenbilanz_widerspruechlich', ergebnis: 'nicht_erstellt' });
    fs.writeFileSync(file, Buffer.from([0xff])); r = spawnSync(process.execPath, [cli, file], { encoding: 'utf8' });
    assert.equal(r.status, 2); assert.equal(JSON.parse(r.stderr).fehler, 'utf8_json_ungueltig');
    fs.writeFileSync(file, Buffer.alloc(MAX_BYTES + 1)); r = spawnSync(process.execPath, [cli, file], { encoding: 'utf8' });
    assert.equal(r.status, 2); assert.equal(JSON.parse(r.stderr).fehler, 'dateigroesse_ungueltig');
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});
