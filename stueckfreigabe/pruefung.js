(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Stueckfreigabe = api;
})(globalThis, function () {
  'use strict';
  const number = n => Number.isSafeInteger(n) && n >= 0;
  const id = s => typeof s === 'string' && s.length > 0 && s.trim() === s;
  const exact = n => {
    if (!Number.isSafeInteger(n)) throw Error('Zahl außerhalb des sicheren Bereichs');
    return n;
  };
  function pruefe(input) {
    if (!input || !number(input.reportedQty) || !Array.isArray(input.events))
      throw Error('Gemeldete Menge oder Ereignisliste ungültig');
    const seen = new Map(), approvals = new Map(), journal = [];
    let approved = 0, amount = 0;
    for (const e of input.events) {
      if (!e || !id(e.id) || !number(e.qty) || !['approve', 'correct'].includes(e.type))
        throw Error('Ungültiges Ereignis');
      if (e.type === 'approve' && (!number(e.rateCents) || e.approvalId !== undefined))
        throw Error('Freigabe benötigt einen Stücksatz');
      if (e.type === 'correct' && (!id(e.approvalId) || e.rateCents !== undefined))
        throw Error('Korrektur benötigt eine Freigabe und übernimmt deren Satz');
      const signature = JSON.stringify([e.type, e.qty, e.rateCents ?? null, e.approvalId ?? null]);
      if (seen.has(e.id)) {
        if (seen.get(e.id) !== signature) throw Error('Widersprüchliche Ereignis-ID: ' + e.id);
        continue;
      }
      seen.set(e.id, signature);
      let delta, rate, approvalId;
      if (e.type === 'approve') {
        approvalId = e.id; rate = e.rateCents; delta = e.qty;
        approvals.set(e.id, {qty: e.qty, rateCents: rate});
      } else {
        approvalId = e.approvalId;
        const previous = approvals.get(approvalId);
        if (!previous) throw Error('Unbekannte Freigabe: ' + approvalId);
        rate = previous.rateCents; delta = e.qty - previous.qty;
        previous.qty = e.qty;
      }
      approved = exact(approved + delta);
      if (approved > input.reportedQty) throw Error('Freigabe übersteigt gemeldete Menge');
      const cents = exact(delta * rate);
      amount = exact(amount + cents);
      journal.push({eventId: e.id, approvalId, qtyDelta: delta, rateCents: rate, amountCents: cents});
    }
    return {reportedQty: input.reportedQty, approvedQty: approved, amountCents: amount, journal};
  }
  return {pruefe};
});
