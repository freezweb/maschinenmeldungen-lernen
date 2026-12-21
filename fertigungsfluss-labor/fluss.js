(function (root, factory) {
  const api = factory(typeof module === 'object' && module.exports
    ? require('../fertigungsauftrag-uebergabe/core.cjs') : root.FertigungsUebergabe);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.FertigungsFluss = api;
})(globalThis, function (handoff) {
  'use strict';
  const stages = ['received', 'validated', 'applied'];
  const validId = x => typeof x === 'string' && /^[A-Z0-9][A-Z0-9_-]{0,63}$/.test(x);
  function evaluate(input) {
    if (!input || !Array.isArray(input.receipts) || input.receipts.length > 500)
      throw Error('receipts muss eine Liste mit höchstens 500 Einträgen sein.');
    const preview = handoff.evaluate(input);
    const targets = new Map(preview.envelopes.map(e => [e.idempotencyKey, e]));
    const ids = new Map(), progress = new Map();
    const receipts = input.receipts.map(r => {
      if (!r || !validId(r.id) || !validId(r.orderId) || !validId(r.targetId) ||
          !Number.isSafeInteger(r.revision) || r.revision < 1 || !stages.includes(r.stage))
        return {result:'invalid'};
      const key = r.orderId + '@' + r.revision;
      const content = JSON.stringify([key, r.targetId, r.stage]);
      if (ids.has(r.id)) return {id:r.id, result:ids.get(r.id) === content ? 'duplicate' : 'conflict'};
      ids.set(r.id, content);
      const envelope = targets.get(key);
      if (!envelope) return {id:r.id, result:'no_candidate'};
      if (envelope.targetId !== r.targetId) return {id:r.id, result:'wrong_target'};
      const next = stages.indexOf(r.stage);
      if (next !== (progress.get(key) ?? -1) + 1) return {id:r.id, result:'out_of_sequence'};
      progress.set(key, next);
      return {id:r.id, result:r.stage};
    });
    return {
      orders:preview.results,
      receipts,
      candidates:preview.envelopes.map(e => ({
        key:e.idempotencyKey, targetId:e.targetId,
        simulatedStage:stages[progress.get(e.idempotencyKey)] || 'no_receipt'
      })),
      limitation:'Simulation ohne Übertragung, Buchung oder Maschinenfreigabe.'
    };
  }
  return {evaluate};
});
