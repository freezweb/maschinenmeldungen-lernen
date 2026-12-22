/* Synthetic learning model. No machine, network or ERP connection. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Nacharbeit = factory();
})(globalThis, function () {
  'use strict';
  function pruefen(rows) {
    const events = new Map(), pieces = new Map(), blocked = new Set();
    let repeats = 0, unassigned = 0;
    for (const r of rows) {
      const piece = typeof r.piece === 'string' && r.piece.trim() ? r.piece : null;
      if (piece && !pieces.has(piece)) pieces.set(piece, []);
      if (!piece || typeof r.source !== 'string' || !r.source.trim() ||
          typeof r.id !== 'string' || !r.id.trim() || !Number.isSafeInteger(r.attempt) ||
          r.attempt < 1 || !['rework', 'pass', 'scrap'].includes(r.result)) {
        unassigned++; if (piece) blocked.add(piece); continue;
      }
      const key = JSON.stringify([r.source, r.id]);
      const value = JSON.stringify([piece, r.attempt, r.result]);
      const old = events.get(key);
      if (old) {
        if (old.value === value) repeats++;
        else { blocked.add(old.piece); blocked.add(piece); }
        continue;
      }
      events.set(key, { value, piece });
      pieces.get(piece).push(r);
    }
    const results = [];
    for (const [piece, attempts] of pieces) {
      let state = blocked.has(piece) ? 'conflict' : 'open';
      if (state !== 'conflict') {
        attempts.sort((a, b) => a.attempt - b.attempt);
        for (let i = 0; i < attempts.length; i++) {
          if (attempts[i].attempt !== i + 1 || (i > 0 && attempts[i-1].result !== 'rework')) {
            state = 'conflict'; break;
          }
          state = attempts[i].result === 'pass' ? 'good' : attempts[i].result === 'scrap' ? 'scrap' : 'open';
        }
      }
      results.push({ piece, state });
    }
    return { results, repeats, unassigned, good: results.filter(r => r.state === 'good').length,
      scrap: results.filter(r => r.state === 'scrap').length,
      open: results.filter(r => r.state === 'open').length,
      conflict: results.filter(r => r.state === 'conflict').length };
  }
  return { pruefen };
});
