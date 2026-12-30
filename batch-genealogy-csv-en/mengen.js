'use strict';
// Compare only quantities explicitly marked as documented, in the same unit.
function compareDocumentedQuantities(edges) {
  const nodes = new Map();
  function amount(q) {
    const [whole, fraction=''] = String(q).split('.');
    if (!/^\d+$/.test(whole) || !/^\d{0,6}$/.test(fraction)) throw Error('Invalid quantity.');
    return BigInt(whole) * 1000000n + BigInt(fraction.padEnd(6, '0'));
  }
  function entry(name) {
    if (!nodes.has(name)) nodes.set(name, {incoming:[], outgoing:[]});
    return nodes.get(name);
  }
  for (const e of edges) {
    if (e.state !== 'belegt' || e.qty === null) continue;
    const q = {unit:e.unit, amount:amount(e.qty)};
    entry(e.from).outgoing.push(q);
    entry(e.to).incoming.push(q);
  }
  const results = [];
  for (const [node, {incoming, outgoing}] of nodes) {
    if (!incoming.length || !outgoing.length) continue;
    const units = new Set([...incoming, ...outgoing].map(x => x.unit));
    if (units.size !== 1) { results.push({node, status:'mixed'}); continue; }
    const sum = rows => rows.reduce((a, x) => a + x.amount, 0n);
    const difference = sum(incoming) - sum(outgoing);
    const absolute = difference < 0n ? -difference : difference;
    const decimal = (absolute / 1000000n).toString() +
      (absolute % 1000000n ? '.' + (absolute % 1000000n).toString().padStart(6,'0').replace(/0+$/,'') : '');
    results.push({node, status:difference < 0n ? 'exceeds' : difference === 0n ? 'equal' : 'remaining',
      quantity:decimal, unit:[...units][0]});
  }
  return results;
}
if (typeof module !== 'undefined') module.exports = {compareDocumentedQuantities};
