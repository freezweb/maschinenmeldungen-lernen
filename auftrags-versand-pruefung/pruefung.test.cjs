'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { checkOrdersAndShipments: check } = require('./pruefung.cjs');
const demo = require('./demo.json');
const expected = require('./erwartet.json');
const order = (id, quantity) => ({ id, quantity });
const shipment = (id, orderId, quantity) => ({ id, orderId, quantity });
const input = (orders, shipments) => ({ kind: 'HYPOTHETISCH', orders, shipments });

test('Zehn bestellte und zehn versandte Stück ergeben im Beispiel vollständig', () => {
  const result = check(input([order('DEMO-A', 10)], [shipment('DEMO-S', 'DEMO-A', 10)]));
  assert.equal(result.orders[0].status, 'full');
  assert.equal(result.orders[0].countedShipmentQuantity, 10);
  assert.equal(result.orders[0].openQuantity, 0);
});

test('Fünf bestellte und drei versandte Stück lassen zwei offen', () => {
  const result = check(input([order('DEMO-A', 5)], [shipment('DEMO-S', 'DEMO-A', 3)]));
  assert.equal(result.orders[0].status, 'partial');
  assert.equal(result.orders[0].openQuantity, 2);
});

test('Eine identisch wiederholte Versandkennung erhöht die Menge nicht', () => {
  const row = shipment('DEMO-S', 'DEMO-A', 3);
  const result = check(input([order('DEMO-A', 5)], [row, { ...row }]));
  assert.equal(result.orders[0].countedShipmentQuantity, 3);
  assert.equal(result.orders[0].openQuantity, 2);
  assert.equal(result.summary.identicalRepeats, 1);
  assert.equal(result.summary.countedEvents, 1);
});

test('Eine unbekannte Auftragskennung bleibt stehen und erzeugt keinen Phantomauftrag', () => {
  const result = check(input([order('DEMO-A', 5)], [shipment('DEMO-S', 'DEMO-FEHLT', 3)]));
  assert.equal(result.orders.length, 1);
  assert.equal(result.orders[0].status, 'open');
  assert.equal(result.orders[0].openQuantity, 5);
  assert.equal(result.eventGroups[0].reason, 'unknown_order');
  assert.equal(result.summary.countedEvents, 0);
});

test('Abweichende Mengen unter derselben Versandkennung sperren alle Varianten', () => {
  const result = check(input([order('DEMO-A', 5)], [shipment('DEMO-S', 'DEMO-A', 3), shipment('DEMO-S', 'DEMO-A', 4)]));
  assert.equal(result.orders[0].countedShipmentQuantity, 0);
  assert.equal(result.orders[0].status, 'clarify');
  assert.equal(result.orders[0].openQuantity, null);
  assert.equal(result.eventGroups[0].reason, 'conflicting_event');
});

test('Auch ein Wechsel der Auftragskennung ist ein Konflikt für beide bekannten Aufträge', () => {
  const result = check(input([order('DEMO-A', 5), order('DEMO-B', 5)], [shipment('DEMO-S', 'DEMO-A', 3), shipment('DEMO-S', 'DEMO-B', 3)]));
  assert.deepEqual(result.orders.map(row => row.status), ['clarify', 'clarify']);
  assert.equal(result.summary.countedEvents, 0);
  assert.deepEqual(result.eventGroups[0].orderIds, ['DEMO-A', 'DEMO-B']);
});

test('Verschiedene eindeutige Versandvorgänge desselben Auftrags werden addiert', () => {
  const result = check(input([order('DEMO-A', 5)], [shipment('DEMO-S1', 'DEMO-A', 2), shipment('DEMO-S2', 'DEMO-A', 3)]));
  assert.equal(result.orders[0].status, 'full');
  assert.equal(result.orders[0].countedShipmentQuantity, 5);
  assert.equal(result.summary.countedEvents, 2);
});

test('Unklare Gruppen verhindern eine definitive Restmengenanzeige trotz weiterer klarer Meldung', () => {
  const result = check(input([order('DEMO-A', 5)], [shipment('DEMO-S1', 'DEMO-A', 1), shipment('DEMO-S2', 'DEMO-A', 3), shipment('DEMO-S2', 'DEMO-A', 4)]));
  assert.equal(result.orders[0].countedShipmentQuantity, 1);
  assert.equal(result.orders[0].status, 'clarify');
  assert.equal(result.orders[0].openQuantity, null);
});

test('Eine Übermenge wird nicht durch einen negativen Rest oder stilles Abschneiden versteckt', () => {
  const result = check(input([order('DEMO-A', 5)], [shipment('DEMO-S1', 'DEMO-A', 3), shipment('DEMO-S2', 'DEMO-A', 4)]));
  assert.equal(result.orders[0].countedShipmentQuantity, 7);
  assert.equal(result.orders[0].status, 'clarify');
  assert.equal(result.orders[0].openQuantity, null);
  assert.deepEqual(result.orders[0].reasons, ['over_delivery']);
});

test('Die Beispieldatei erfüllt die fest hinterlegte Ergebnistabelle', () => {
  assert.deepEqual(check(demo), expected);
});

function* permutations(rows) {
  if (!rows.length) { yield []; return; }
  for (let i = 0; i < rows.length; i++) {
    for (const tail of permutations(rows.slice(0, i).concat(rows.slice(i + 1)))) {
      yield [rows[i], ...tail];
    }
  }
}

test('Alle 720 Zeilenreihenfolgen liefern dasselbe Ergebnis statt einer ersten Gewinnerzeile', () => {
  let count = 0;
  for (const shipments of permutations(demo.shipments)) {
    assert.deepEqual(check(input([...demo.orders].reverse(), shipments)), expected);
    count += 1;
  }
  assert.equal(count, 720);
});

function freeze(value) {
  if (value && typeof value === 'object') { Object.values(value).forEach(freeze); Object.freeze(value); }
  return value;
}

test('Die Prüfung verändert ihre Eingabe nicht und hält keinen Stand zwischen Aufrufen', () => {
  const copy = freeze(structuredClone(demo));
  const before = JSON.stringify(copy);
  assert.deepEqual(check(copy), expected);
  assert.deepEqual(check(copy), expected);
  assert.equal(JSON.stringify(copy), before);
});

test('Mehrdeutige führende Auftragslisten werden vor jeder Vorschau abgelehnt', () => {
  assert.throws(() => check(input([order('DEMO-A', 5), order('DEMO-A', 6)], [])), /mehrdeutige Kennung/);
});

test('Fehlerhafte Mengen werden nicht umgewandelt, gerundet oder übersprungen', () => {
  for (const value of ['3', 0, -1, 1.5, null, NaN, Infinity, 1000001, Number.MAX_SAFE_INTEGER + 1]) {
    assert.throws(() => check(input([order('DEMO-A', 5)], [shipment('DEMO-S', 'DEMO-A', value)])));
  }
});

test('Fehlende oder zusätzliche Felder und echte Kennungen werden abgelehnt', () => {
  assert.throws(() => check({ ...demo, revision: 1 }));
  assert.throws(() => check({ ...demo, kind: 'ECHT' }));
  assert.throws(() => check(input([order('AUFTRAG-123', 5)], [])));
  assert.throws(() => check(input([order('DEMO-A', 5)], [{ id: 'DEMO-S', quantity: 3 }])));
  assert.throws(() => check(input([order('DEMO-A', 5)], [{ ...shipment('DEMO-S', 'DEMO-A', 3), revision: 1 }])));
  assert.throws(() => check({ kind: 'HYPOTHETISCH', orders: {}, shipments: [] }));
  assert.throws(() => check(input([], new Array(1001).fill(shipment('DEMO-S', 'DEMO-A', 1)))));
});

test('Leere Listen liefern eine leere Vorschau', () => {
  const result = check(input([], []));
  assert.deepEqual(result.orders, []);
  assert.deepEqual(result.eventGroups, []);
  assert.equal(result.summary.orders, 0);
});

test('Lückenhafte Listen in einem direkten JavaScript-Aufruf werden nicht still übersprungen', () => {
  assert.throws(() => check(input(new Array(1), [])), /Unzulässige Struktur/);
  assert.throws(() => check(input([order('DEMO-A', 5)], new Array(1))), /Unzulässige Struktur/);
});

test('Der Konsolenaufruf funktioniert aus fremdem Arbeitsverzeichnis und erzeugt keine Datei', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'anesda-shipment-demo-'));
  try {
    const result = spawnSync(process.execPath, [path.join(__dirname, 'pruefung.cjs')], { cwd: dir, encoding: 'utf8', timeout: 10000 });
    assert.equal(result.status, 0);
    assert.equal(result.stderr, '');
    assert.deepEqual(JSON.parse(result.stdout), expected);
    assert.deepEqual(fs.readdirSync(dir), []);
  } finally { fs.rmdirSync(dir); }
});

test('Ein JSON-Fehler gibt keine Vorschau und keinen Auszug aus den Eingabedaten aus', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'anesda-shipment-error-'));
  const file = path.join(dir, 'bad.json');
  const marker = 'NUR_ERFUNDENER_TESTWERT';
  try {
    fs.writeFileSync(file, '{ "value": "' + marker + '" ', 'utf8');
    const result = spawnSync(process.execPath, [path.join(__dirname, 'pruefung.cjs'), file], { cwd: dir, encoding: 'utf8', timeout: 10000 });
    assert.equal(result.status, 1);
    assert.equal(result.stdout, '');
    assert.match(result.stderr, /Keine Vorschau erzeugt/);
    assert.ok(!result.stderr.includes(marker));
    assert.ok(!result.stderr.includes(file));
    assert.deepEqual(fs.readdirSync(dir), ['bad.json']);
  } finally { fs.unlinkSync(file); fs.rmdirSync(dir); }
});

test('Eine zu große Datei wird ohne Vorschau und ohne Änderung der Eingabedatei abgelehnt', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'anesda-shipment-limit-'));
  const file = path.join(dir, 'big.json');
  try {
    fs.writeFileSync(file, ' '.repeat(1000001), 'utf8');
    const result = spawnSync(process.execPath, [path.join(__dirname, 'pruefung.cjs'), file], { cwd: dir, encoding: 'utf8', timeout: 10000 });
    assert.equal(result.status, 1);
    assert.equal(result.stdout, '');
    assert.match(result.stderr, /höchstens 1\.000\.000 Bytes/);
    assert.equal(fs.statSync(file).size, 1000001);
    assert.deepEqual(fs.readdirSync(dir), ['big.json']);
  } finally { fs.unlinkSync(file); fs.rmdirSync(dir); }
});
