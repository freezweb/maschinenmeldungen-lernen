'use strict';

// Fictional, offline ledger audit. Quantities are integer units.
const fail = message => { throw new Error(message); };
const label = value => typeof value === 'string' && value.trim() === value && value.length > 0;
const integer = value => Number.isSafeInteger(value);
const key = row => {
  if (!row || !['item', 'warehouse', 'batch', 'unit'].every(k => label(row[k])))
    fail('Missing item, warehouse, batch or unit');
  return JSON.stringify([row.item, row.warehouse, row.batch, row.unit]);
};
const add = (a, b) => {
  const result = a + b;
  if (!integer(result)) fail('Quantity outside safe integer range');
  return result;
};

function audit(input) {
  if (!input || !Array.isArray(input.opening) || !Array.isArray(input.vouchers))
    fail('Expected opening and vouchers arrays');
  const balances = new Map(), ids = new Set(), positions = new Set();
  for (const row of input.opening) {
    const k = key(row);
    if (!integer(row.qty) || row.qty < 0 || balances.has(k)) fail('Invalid or duplicate opening');
    balances.set(k, row.qty);
  }
  const vouchers = input.vouchers.map(v => {
    if (!v || !label(v.id) || ids.has(v.id) || !integer(v.order) || v.order < 0 ||
        typeof v.at !== 'string' || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(v.at) ||
        !Number.isFinite(Date.parse(v.at)) || new Date(v.at).toISOString().replace('.000Z','Z') !== v.at ||
        !Array.isArray(v.rows) || !v.rows.length) fail('Invalid or duplicate voucher');
    const position = JSON.stringify([v.at, v.order]);
    if (positions.has(position)) fail('Ambiguous voucher order');
    ids.add(v.id); positions.add(position);
    const deltas = new Map();
    for (const row of v.rows) {
      const k = key(row);
      if (!integer(row.qty) || row.qty === 0) fail('Invalid movement quantity');
      deltas.set(k, add(deltas.get(k) || 0, row.qty));
    }
    return { ...v, deltas };
  }).sort((a,b) => a.at.localeCompare(b.at) || a.order - b.order);
  const events = [], findings = [];
  for (const v of vouchers) {
    const changes = [];
    for (const [k, delta] of v.deltas) {
      const before = balances.get(k) || 0, after = add(before, delta);
      balances.set(k, after);
      const [item, warehouse, batch, unit] = JSON.parse(k);
      const change = { item, warehouse, batch, unit, before, delta, after };
      changes.push(change);
      if (after < 0) findings.push({ voucher: v.id, ...change });
    }
    events.push({ voucher: v.id, at: v.at, order: v.order, changes });
  }
  return { events, findings };
}

if (require.main === module) {
  try {
    const fs = require('node:fs');
    const input = JSON.parse(fs.readFileSync(process.argv[2] || require('node:path').join(__dirname, 'example.json'), 'utf8'));
    const result = audit(input);
    console.log(JSON.stringify(result, null, 2));
    process.exitCode = result.findings.length ? 1 : 0;
  } catch (e) { console.error(e.message); process.exitCode = 2; }
}
module.exports = { audit };
