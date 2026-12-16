'use strict';
const fs = require('node:fs');

// Offline teaching model. All quantities are integer grams.
function pruefen(data) {
  const validId = x => typeof x === 'string' && /^[A-Z0-9][A-Z0-9-]{0,39}$/.test(x);
  const qty = x => Number.isSafeInteger(x) && x > 0;
  const nonnegative = x => Number.isSafeInteger(x) && x >= 0;
  if (!data || !Array.isArray(data.orders) || !Array.isArray(data.stock) || !Array.isArray(data.reports))
    throw Error('orders, stock und reports fehlen');
  const unique = (rows, key, valid) => {
    const map = new Map();
    for (const row of rows) {
      if (!valid(row) || map.has(key(row))) throw Error('Ungültiger oder doppelter Stammdatensatz');
      map.set(key(row), row);
    }
    return map;
  };
  const orders = unique(data.orders, r => r.id, r => r && validId(r.id) &&
    Number.isSafeInteger(r.revision) && r.revision > 0 && validId(r.machine) &&
    typeof r.released === 'boolean' && qty(r.targetG) &&
    (r.receipt === null || (r.receipt && r.receipt.revision === r.revision && r.receipt.machine === r.machine)));
  const stock = unique(data.stock, r => r.lot, r => r && validId(r.lot) && nonnegative(r.availableG));
  const groups = new Map();
  const invalid = [];
  for (const [index, r] of data.reports.entries()) {
    if (!r || !validId(r.machine) || !validId(r.event)) {
      invalid.push({ index, reason: 'Ereigniskennung fehlt' }); continue;
    }
    const key = r.machine + '/' + r.event;
    const inputsValid = Array.isArray(r.inputs) && r.inputs.length > 0 &&
      r.inputs.every(i => i && validId(i.lot) && qty(i.g)) &&
      new Set(r.inputs.map(i => i.lot)).size === r.inputs.length;
    const valid = validId(r.order) && Number.isSafeInteger(r.revision) && r.revision > 0 &&
      validId(r.outputLot) && qty(r.outputG) && nonnegative(r.scrapG) && inputsValid;
    const normalized = valid ? [r.order, r.revision, r.outputLot, r.outputG, r.scrapG,
      r.inputs.map(i => [i.lot, i.g]).sort((a,b) => a[0].localeCompare(b[0], 'en'))] : null;
    const group = groups.get(key) || { key, rows: [], signatures: new Set(), reasons: new Set() };
    group.rows.push(r);
    group.signatures.add(JSON.stringify(normalized));
    if (!valid) group.reasons.add('Ungültige Mengen oder Kennungen');
    groups.set(key, group);
  }
  const candidates = [];
  for (const group of groups.values()) {
    const r = group.rows[0]; group.report = r;
    if (group.signatures.size > 1) group.reasons.add('Widersprüchliche Ereignis-ID');
    const order = orders.get(r.order);
    if (!order || !order.released || order.revision !== r.revision || order.machine !== r.machine)
      group.reasons.add('Auftragsstand oder Maschine nicht freigegeben');
    else if (!order.receipt) group.reasons.add('Empfang des Auftragsstands unklar');
    if (!group.reasons.size) {
      const sum = r.inputs.reduce((n,i) => n+i.g, 0);
      if (!Number.isSafeInteger(sum) || !Number.isSafeInteger(r.outputG+r.scrapG) || sum !== r.outputG+r.scrapG)
        group.reasons.add('Massenbilanz stimmt nicht');
      if (r.inputs.some(i => !stock.has(i.lot))) group.reasons.add('Unbekannte Eingangscharge');
    }
    if (!group.reasons.size) candidates.push(group);
  }
  // Check all candidates together before accepting any of them.
  const byLot = new Map(), byOrder = new Map(), byOutput = new Map();
  function add(map, key, group, amount) {
    const entry = map.get(key) || { groups: [], total: 0 };
    entry.groups.push(group); entry.total += amount; map.set(key, entry);
  }
  for (const group of candidates) {
    const r = group.report;
    for (const i of r.inputs) add(byLot, i.lot, group, i.g);
    add(byOrder, r.order, group, r.outputG);
    add(byOutput, r.outputLot, group, 1);
  }
  for (const [lot, entry] of byLot)
    if (!Number.isSafeInteger(entry.total) || entry.total > stock.get(lot).availableG)
      for (const g of entry.groups) g.reasons.add('Eingangscharge über verfügbarer Menge: ' + lot);
  for (const [order, entry] of byOrder)
    if (!Number.isSafeInteger(entry.total) || entry.total > orders.get(order).targetG)
      for (const g of entry.groups) g.reasons.add('Auftragsmenge überschritten');
  for (const [lot, entry] of byOutput)
    if (entry.total > 1) for (const g of entry.groups) g.reasons.add('Ausgangscharge mehrfach zugeordnet: ' + lot);
  const accepted = [], held = [...invalid], duplicates = [];
  for (const group of groups.values()) {
    if (group.reasons.size) held.push({ event: group.key, reasons: [...group.reasons].sort() });
    else {
      accepted.push({ event: group.key, order: group.report.order, revision: group.report.revision,
        outputLot: group.report.outputLot, outputG: group.report.outputG, scrapG: group.report.scrapG,
        inputs: group.report.inputs });
      if (group.rows.length > 1) duplicates.push({ event: group.key, ignored: group.rows.length-1 });
    }
  }
  return { accepted, held, duplicates, complete: held.length === 0,
    note: 'Nur Vorschau. Offene Meldungen verhindern eine vollständige Bilanz.' };
}
module.exports = { pruefen };
if (require.main === module) {
  const data = JSON.parse(fs.readFileSync(process.argv[2] || require.resolve('./demo.json'), 'utf8'));
  console.log(JSON.stringify(pruefen(data), null, 2));
}
