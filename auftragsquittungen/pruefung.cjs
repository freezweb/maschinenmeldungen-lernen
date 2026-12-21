'use strict';
const fs = require('node:fs');

// This is a teaching model. It never sends commands or changes a machine.
function check(orders, receipts) {
  if (!Array.isArray(orders) || !Array.isArray(receipts) || orders.length > 100 || receipts.length > 500)
    throw new Error('Erwartet werden höchstens 100 Aufträge und 500 Quittungen.');
  const known = new Map(), latest = new Map(), seen = new Map(), stage = new Map();
  const validId = v => typeof v === 'string' && /^[A-Z0-9-]{1,48}$/.test(v);
  for (const o of orders) {
    if (!o || !validId(o.order) || !Number.isSafeInteger(o.revision) || o.revision < 1)
      throw new Error('Ungültiger Auftragsstand.');
    const key = o.order + '/' + o.revision;
    if (known.has(key)) throw new Error('Auftragsstand doppelt definiert.');
    known.set(key, true);
    latest.set(o.order, Math.max(latest.get(o.order) || 0, o.revision));
  }
  const stages = ['received', 'validated', 'applied'];
  return receipts.map(r => {
    if (!r || !validId(r.id) || !validId(r.order) || !Number.isSafeInteger(r.revision) ||
        r.revision < 1 || !stages.includes(r.stage))
      return { result: 'invalid' };
    const key = r.order + '/' + r.revision;
    const content = JSON.stringify([key, r.stage]);
    if (seen.has(r.id)) return { id: r.id, result: seen.get(r.id) === content ? 'duplicate' : 'conflict' };
    seen.set(r.id, content);
    if (!known.has(key)) return { id: r.id, result: 'unknown_order_revision' };
    if (r.revision < latest.get(r.order)) return { id: r.id, result: 'stale_revision' };
    const next = stages.indexOf(r.stage), previous = stage.has(key) ? stage.get(key) : -1;
    if (next !== previous + 1) return { id: r.id, result: 'out_of_sequence' };
    stage.set(key, next);
    return { id: r.id, result: r.stage };
  });
}
module.exports = { check };
if (require.main === module) {
  try {
    const input = JSON.parse(fs.readFileSync(process.argv[2] || 'demo.json', 'utf8'));
    console.log(JSON.stringify(check(input.orders, input.receipts), null, 2));
  } catch (e) { console.error(e.message); process.exitCode = 1; }
}
