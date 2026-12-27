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
  function restoreCsv(text) {
    if (typeof text !== 'string' || text.length > 4096) return { error: 'CSV is too large' };
    const lines = text.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').split('\n');
    if (lines.at(-1) === '') lines.pop();
    if (lines.shift() !== 'label_id,lot,quantity' || lines.length > Object.keys(labels).length)
      return { error: 'Invalid CSV header or row count' };
    let records = [];
    for (const line of lines) {
      const fields = line.split(',');
      if (fields.length !== 3 || !/^[1-9][0-9]*$/.test(fields[2])) return { error: 'Invalid CSV row' };
      const [id, lot, quantity] = fields;
      if (!Object.hasOwn(labels, id) || labels[id].lot !== lot) return { error: 'Unknown label or lot' };
      const result = add(records, id, quantity);
      if (result.error) return result;
      records = result.records;
    }
    return { records };
  }
  return { labels, expected, add, totals, csv, restoreCsv };
});
