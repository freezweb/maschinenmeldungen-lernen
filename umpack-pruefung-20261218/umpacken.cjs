'use strict';

const fs = require('node:fs');
const path = require('node:path');
const fail = message => { throw new Error(message); };
const label = x => typeof x === 'string' && x.length > 0 && x.trim() === x;
const time = x => typeof x === 'string' &&
  /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(x) &&
  Number.isFinite(Date.parse(x)) && new Date(x).toISOString().replace('.000Z', 'Z') === x;
const add = (a, b) => {
  const n = a + b;
  if (!Number.isSafeInteger(n)) fail('Quantity outside safe integer range');
  return n;
};
const key = (item, batch, warehouse, unit) => {
  if (![item, batch, warehouse, unit].every(label)) fail('Missing stock key');
  return JSON.stringify([item, batch, warehouse, unit]);
};

// Fictional ledger only. A transfer withdraws before it credits, including
// transfers whose source and destination are the same stock key.
function audit(input, asOf) {
  if (!input || !Array.isArray(input.opening) || !Array.isArray(input.events) ||
      (asOf !== undefined && !time(asOf))) fail('Invalid input or cutoff');
  const balances = new Map(), ids = new Set(), positions = new Set();
  for (const row of input.opening) {
    const k = key(row.item, row.batch, row.warehouse, row.unit);
    if (!Number.isSafeInteger(row.qty) || row.qty < 0 || balances.has(k)) fail('Invalid opening');
    balances.set(k, row.qty);
  }
  const events = input.events.map(e => {
    if (!e || !label(e.id) || ids.has(e.id) || !time(e.effectiveAt) ||
        !time(e.recordedAt) || !Number.isSafeInteger(e.order) || e.order < 0 ||
        !Number.isSafeInteger(e.qty) || e.qty <= 0 ||
        !['receipt', 'issue', 'transfer'].includes(e.type)) fail('Invalid or duplicate event');
    const pos = JSON.stringify([e.effectiveAt, e.order]);
    if (positions.has(pos)) fail('Ambiguous effective order');
    ids.add(e.id); positions.add(pos);
    const from = e.type === 'receipt' ? null : key(e.item, e.batch, e.from, e.unit);
    const to = e.type === 'issue' ? null : key(e.item, e.batch, e.to, e.unit);
    for (const k of [from, to]) if (k !== null && !balances.has(k)) fail('Opening not specified for stock key');
    return { ...e, fromKey: from, toKey: to };
  }).filter(e => asOf === undefined || e.recordedAt <= asOf)
    .sort((a,b) => a.effectiveAt.localeCompare(b.effectiveAt) || a.order - b.order);
  const findings = [], trace = [];
  for (const e of events) {
    const available = e.fromKey === null ? null : balances.get(e.fromKey);
    if (available !== null) {
      if (available < e.qty) findings.push({ id: e.id, available, requested: e.qty,
        shortage: add(e.qty, -available), stock: JSON.parse(e.fromKey) });
      balances.set(e.fromKey, add(available, -e.qty));
    }
    if (e.toKey !== null) balances.set(e.toKey, add(balances.get(e.toKey), e.qty));
    trace.push({ id: e.id, effectiveAt: e.effectiveAt, recordedAt: e.recordedAt,
      availableBeforeWithdrawal: available, qty: e.qty });
  }
  return { trace, findings, balances: [...balances].map(([k,qty]) => ({ stock: JSON.parse(k), qty })) };
}
if (require.main === module) {
  try {
    const input = JSON.parse(fs.readFileSync(process.argv[2] || path.join(__dirname, 'demo.json'), 'utf8'));
    const result = audit(input, process.argv[3]);
    console.log(JSON.stringify(result, null, 2));
    process.exitCode = result.findings.length ? 1 : 0;
  } catch (e) { console.error(e.message); process.exitCode = 2; }
}
module.exports = { audit };
