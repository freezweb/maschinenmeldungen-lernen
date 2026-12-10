'use strict';

// © 2026 Anesda Nord UG (haftungsbeschränkt). Siehe ../NOTICE.md.
// Eigenständiges Lernbeispiel mit erfundenen Daten, keine Buchungsfunktion.
const MAX_ROWS = 1000;
const MAX_QUANTITY = 1000000;
const demoId = /^DEMO-[A-Z0-9][A-Z0-9-]{0,40}$/;
const compare = (a, b) => a < b ? -1 : a > b ? 1 : 0;

function exactObject(value, fields, label) {
  if (!value || typeof value !== 'object' || Array.isArray(value)
      || ![Object.prototype, null].includes(Object.getPrototypeOf(value))
      || Object.keys(value).sort().join('|') !== [...fields].sort().join('|')) {
    throw new Error(`Unzulässige Struktur: ${label}.`);
  }
}

function id(value, label) {
  if (typeof value !== 'string' || !demoId.test(value)) {
    throw new Error(`Erwartet wird eine erfundene DEMO-Kennung: ${label}.`);
  }
}

function quantity(value, label) {
  if (!Number.isSafeInteger(value) || value < 1 || value > MAX_QUANTITY) {
    throw new Error(`Erwartet wird eine ganze Stückzahl von 1 bis ${MAX_QUANTITY}: ${label}.`);
  }
}

function checkOrdersAndShipments(input) {
  exactObject(input, ['kind', 'orders', 'shipments'], 'Eingabe');
  if (input.kind !== 'HYPOTHETISCH') {
    throw new Error('Das Beispiel erwartet ausschließlich erfundene Daten mit HYPOTHETISCH-Markierung.');
  }
  for (const field of ['orders', 'shipments']) {
    if (!Array.isArray(input[field]) || input[field].length > MAX_ROWS) {
      throw new Error(`Erwartet wird eine Liste mit höchstens ${MAX_ROWS} Zeilen: ${field}.`);
    }
  }

  // Erst alle Zeilen validieren. Fehler werden nicht still übersprungen.
  const orders = new Map();
  for (const [index, row] of input.orders.entries()) {
    const label = `Auftragszeile ${index + 1}`;
    exactObject(row, ['id', 'quantity'], label);
    id(row.id, label);
    quantity(row.quantity, label);
    if (orders.has(row.id)) throw new Error('Die Auftragsliste enthält eine mehrdeutige Kennung.');
    orders.set(row.id, row.quantity);
  }
  const groups = new Map();
  for (const [index, row] of input.shipments.entries()) {
    const label = `Versandzeile ${index + 1}`;
    exactObject(row, ['id', 'orderId', 'quantity'], label);
    id(row.id, label);
    id(row.orderId, label);
    quantity(row.quantity, label);
    if (!groups.has(row.id)) groups.set(row.id, []);
    groups.get(row.id).push({ orderId: row.orderId, quantity: row.quantity });
  }

  const sums = new Map([...orders.keys()].map(key => [key, 0]));
  const flags = new Map([...orders.keys()].map(key => [key, new Set()]));
  const eventGroups = [];
  let identicalRepeats = 0;
  let countedEvents = 0;
  for (const eventId of [...groups.keys()].sort(compare)) {
    const rows = groups.get(eventId);
    const first = rows[0];
    const orderIds = [...new Set(rows.map(row => row.orderId))].sort(compare);
    const conflicting = rows.some(row => row.orderId !== first.orderId || row.quantity !== first.quantity);
    if (conflicting) {
      for (const orderId of orderIds) {
        if (flags.has(orderId)) flags.get(orderId).add('conflicting_event');
      }
      eventGroups.push({ eventId, status: 'held', reason: 'conflicting_event', orderIds, inputRows: rows.length });
      continue;
    }
    if (!orders.has(first.orderId)) {
      eventGroups.push({ eventId, status: 'held', reason: 'unknown_order', orderIds, inputRows: rows.length });
      continue;
    }
    // Eine identische Wiederholung trägt innerhalb dieses vollständigen Laufs nichts bei.
    identicalRepeats += rows.length - 1;
    const sum = sums.get(first.orderId) + first.quantity;
    if (!Number.isSafeInteger(sum)) throw new Error('Die Beispielsumme überschreitet den sicheren Zahlenbereich.');
    sums.set(first.orderId, sum);
    countedEvents += 1;
    eventGroups.push({ eventId, status: 'counted', reason: null, orderIds, inputRows: rows.length });
  }

  const resultOrders = [...orders.keys()].sort(compare).map(orderId => {
    const orderedQuantity = orders.get(orderId);
    const countedShipmentQuantity = sums.get(orderId);
    if (countedShipmentQuantity > orderedQuantity) flags.get(orderId).add('over_delivery');
    const reasons = [...flags.get(orderId)].sort(compare);
    const status = reasons.length ? 'clarify'
      : countedShipmentQuantity === orderedQuantity ? 'full'
      : countedShipmentQuantity > 0 ? 'partial' : 'open';
    return {
      orderId, orderedQuantity, countedShipmentQuantity,
      openQuantity: reasons.length ? null : orderedQuantity - countedShipmentQuantity,
      status, reasons,
    };
  });
  return {
    kind: 'HYPOTHETISCH', mode: 'fictional_preview',
    summary: {
      orders: resultOrders.length,
      fullOrders: resultOrders.filter(row => row.status === 'full').length,
      partialOrders: resultOrders.filter(row => row.status === 'partial').length,
      openOrders: resultOrders.filter(row => row.status === 'open').length,
      clarificationOrders: resultOrders.filter(row => row.status === 'clarify').length,
      countedEvents, identicalRepeats,
      heldEventGroups: eventGroups.filter(row => row.status === 'held').length,
    },
    orders: resultOrders, eventGroups,
  };
}

module.exports = { checkOrdersAndShipments };

if (require.main === module) {
  const fs = require('node:fs');
  const path = require('node:path');
  if (process.argv.length > 3) {
    process.stderr.write('Aufruf: node auftrags-versand-pruefung/pruefung.cjs [lokale-demo.json]\n');
    process.exitCode = 2;
  } else {
    try {
      const file = process.argv[2] || path.join(__dirname, 'demo.json');
      const stat = fs.statSync(file);
      if (!stat.isFile() || stat.size > 1000000) throw new Error('Die Eingabe muss eine lokale JSON-Datei mit höchstens 1.000.000 Bytes sein.');
      let input;
      try { input = JSON.parse(fs.readFileSync(file, 'utf8')); }
      catch { throw new Error('Die Eingabe muss gültiges UTF-8-JSON enthalten.'); }
      const result = checkOrdersAndShipments(input);
      process.stdout.write(JSON.stringify(result, null, 2) + '\n');
    } catch (error) {
      // Dateipfade, Parser-Auszüge und unbekannte Eingabewerte nicht ausgeben.
      const safe = error && !error.code ? error.message : 'Die lokale Eingabedatei konnte nicht gelesen werden.';
      process.stderr.write(`Keine Vorschau erzeugt. ${safe}\n`);
      process.exitCode = 1;
    }
  }
}
