// Local, synthetic teaching model. No ERP connection.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.BatchRows = factory();
})(globalThis, function () {
  function check(input) {
    if (!input || !Array.isArray(input.transfer) || !Array.isArray(input.manufacture)
      || input.transfer.length > 1000 || input.manufacture.length > 1000)
      throw new Error('Expected transfer and manufacture arrays, at most 1000 rows each.');
    const validId = x => typeof x === 'string' && /^[A-Za-z0-9_-]{1,64}$/.test(x);
    const validQty = x => Number.isSafeInteger(x) && x > 0 && x <= 1000000000;
    const source = new Map(), seen = new Set(), problems = [], totals = new Map();
    for (const r of input.transfer) {
      if (!r || !validId(r.id) || !validId(r.batch) || !validQty(r.grams) || source.has(r.id))
        throw new Error('Invalid or duplicate transfer row.');
      source.set(r.id, r); totals.set(r.id, 0);
    }
    for (const r of input.manufacture) {
      if (!r || !validId(r.id) || !validId(r.batch) || !validQty(r.grams) || seen.has(r.id))
        throw new Error('Invalid or duplicate manufacture row.');
      seen.add(r.id);
      if (!validId(r.transferRow) || !source.has(r.transferRow)) {
        problems.push(r.id + ': missing or unknown transfer row reference'); continue;
      }
      const s = source.get(r.transferRow);
      if (s.batch !== r.batch) {
        problems.push(r.id + ': batch differs from referenced transfer row'); continue;
      }
      totals.set(s.id, totals.get(s.id) + r.grams);
    }
    const rows = [...source.values()].map(s => {
      const matched = totals.get(s.id);
      if (matched !== s.grams) problems.push(s.id + ': documented quantity differs');
      return {id:s.id, batch:s.batch, expectedGrams:s.grams, referencedGrams:matched};
    });
    return {consistent:source.size > 0 && problems.length === 0, rows, problems};
  }
  return {check};
});
