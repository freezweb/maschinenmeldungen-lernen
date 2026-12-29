(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.ChargenUmrechnung = api;
})(globalThis, function () {
  'use strict';
  // Mass is represented in integer grams. Each factor belongs to one lot.
  function review(lot, pieces, factors) {
    if (typeof lot !== 'string' || !/^CH-[A-Z0-9]{1,12}$/.test(lot) ||
        !Number.isSafeInteger(pieces) || pieces < 0 || pieces > 1000000 ||
        !Array.isArray(factors) || factors.length > 100) throw Error('INVALID_INPUT');
    for (const f of factors) {
      if (!f || typeof f.lot !== 'string' || !/^CH-[A-Z0-9]{1,12}$/.test(f.lot) ||
          !Number.isSafeInteger(f.gramsPerPiece) || f.gramsPerPiece <= 0 ||
          f.gramsPerPiece > 1000000 || typeof f.approved !== 'boolean') throw Error('INVALID_INPUT');
    }
    const matches = factors.filter(f => f.lot === lot && f.approved);
    if (!matches.length) return {state:'missing', grams:null};
    if (new Set(matches.map(f => f.gramsPerPiece)).size !== 1)
      return {state:'conflict', grams:null};
    return {state:'calculated', grams:pieces * matches[0].gramsPerPiece};
  }
  return {review};
});
