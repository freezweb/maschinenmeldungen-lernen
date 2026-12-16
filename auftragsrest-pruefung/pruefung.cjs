const fs = require('node:fs');

// Alle Mengen sind ganze Stück. Die betrachtete Fertigung ist in credited und
// otherOpenReserved noch nicht enthalten.
function review(input) {
  if (!input || !Array.isArray(input.orders) || !Array.isArray(input.allocations)) throw Error('orders und allocations erforderlich');
  const qty = (n, field) => {
    if (!Number.isSafeInteger(n) || n < 0) throw Error(`${field}: nichtnegative ganze Stückzahl erforderlich`);
    return n;
  };
  const id = (v, field) => {
    if (typeof v !== 'string' || !v.trim() || v !== v.trim()) throw Error(`${field}: Kennung erforderlich`);
    return v;
  };
  const actual = qty(input.actual, 'actual');
  const orders = new Map();
  for (const o of input.orders) {
    const key = id(o.id, 'order');
    if (orders.has(key)) throw Error(`Doppelter Auftragszeilenschlüssel ${key}`);
    const ordered = qty(o.ordered, 'ordered'), credited = qty(o.credited, 'credited');
    const otherOpenReserved = qty(o.otherOpenReserved, 'otherOpenReserved');
    if (credited + otherOpenReserved > ordered) throw Error(`Bestehende Überdeckung ${key}`);
    orders.set(key, { id: key, ordered, credited, otherOpenReserved, allocated: 0 });
  }
  let assigned = 0;
  const seen = new Set();
  for (const a of input.allocations) {
    const key = id(a.order, 'allocation.order');
    if (!orders.has(key) || seen.has(key)) throw Error(`Unbekannte oder doppelte Zuordnung ${key}`);
    seen.add(key);
    const amount = qty(a.qty, 'allocation.qty');
    const o = orders.get(key);
    if (o.credited + o.otherOpenReserved + amount > o.ordered) throw Error(`Überdeckung durch Zuordnung ${key}`);
    o.allocated = amount; assigned += amount;
    if (!Number.isSafeInteger(assigned) || assigned > actual) throw Error('Zuordnung übersteigt Istmenge');
  }
  return {
    actual, assigned, unassigned: actual - assigned,
    status: actual === assigned ? 'vollständig_zugeordnet' : 'Zuordnung_offen',
    orders: [...orders.values()].map(o => ({ ...o,
      remaining: actual === assigned ? o.ordered - o.credited - o.allocated : null,
      availableForPlanning: actual === assigned ? o.ordered - o.credited - o.allocated - o.otherOpenReserved : null
    }))
  };
}
module.exports = { review };
if (require.main === module) {
  try {
    const file = process.argv[2] || require('node:path').join(__dirname, 'demo.json');
    console.log(JSON.stringify(review(JSON.parse(fs.readFileSync(file, 'utf8'))), null, 2));
  } catch (e) { console.error(e.message); process.exitCode = 1; }
}
