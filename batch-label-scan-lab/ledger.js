(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.BatchLedger = api;
})(globalThis, function () {
  'use strict';
  const labels = Object.freeze({
    A01: Object.freeze({ lot: 'LOT-A', quantity: 60 }),
    A02: Object.freeze({ lot: 'LOT-A', quantity: 40 }),
    B01: Object.freeze({ lot: 'LOT-B', quantity: 25 })
  });
  const expected = Object.freeze({ 'LOT-A': 100, 'LOT-B': 25 });
  function add(records, rawId, rawQuantity) {
    const id = String(rawId).trim().toUpperCase();
    if (!Object.hasOwn(labels, id)) return { error: 'Unknown label' };
    if (records.some(r => r.id === id)) return { error: 'Label already scanned' };
    const quantity = Number(rawQuantity);
    if (!Number.isSafeInteger(quantity) || quantity <= 0 || quantity !== labels[id].quantity)
      return { error: 'Quantity does not match the label' };
    return { records: [...records, { id, lot: labels[id].lot, quantity }] };
  }
  function totals(records) {
    return Object.fromEntries(Object.entries(expected).map(([lot, target]) => {
      const actual = records.filter(r => r.lot === lot).reduce((n, r) => n + r.quantity, 0);
      return [lot, { actual, target, remaining: target - actual }];
    }));
  }
  function csv(records) {
    return ['label_id,lot,quantity', ...records.map(r => `${r.id},${r.lot},${r.quantity}`)].join('\n') + '\n';
  }
  return { labels, expected, add, totals, csv };
});
