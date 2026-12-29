(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.ProductionReplay = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  function scenario(orders, delay, conflict) {
    if (!Number.isInteger(orders) || orders < 1 || orders > 40 ||
        !Number.isInteger(delay) || delay < 2 || delay > 30) throw new RangeError('Ungültiger Versuch');
    const expected = new Map(), deliveries = [];
    for (let i = 0; i < orders; i++) {
      const order = 'F' + String(i).padStart(3, '0');
      for (let r = 1; r <= 3; r++) {
        const key = order + ':' + r, quantity = 2 + (i * 7 + r * 11) % 19;
        expected.set(order, (expected.get(order) || 0) + quantity);
        const at = i * 50 + [0, 3, 10][r - 1];
        for (const d of [0, 1, delay]) deliveries.push({at: at + d, order, key, quantity});
        if (conflict && r === 1) deliveries.push({at: i * 50 + 49, order, key, quantity: quantity + 7});
      }
    }
    deliveries.sort((a, b) => a.at - b.at);
    return {expected, deliveries};
  }
  function process(deliveries, mode, windowSeconds) {
    if (!['append', 'window', 'keyed'].includes(mode) || !Number.isInteger(windowSeconds) || windowSeconds < 1 || windowSeconds > 30) throw new RangeError('Ungültige Regel');
    const totals = new Map(), seen = new Map(), last = new Map();
    let booked = 0, conflicts = 0;
    for (const e of deliveries) {
      if (mode === 'keyed') {
        if (!e.key) { conflicts++; continue; }
        if (seen.has(e.key)) {
          const prior = seen.get(e.key);
          if (prior.order !== e.order || prior.quantity !== e.quantity) conflicts++;
          continue;
        }
        seen.set(e.key, e);
      } else if (mode === 'window') {
        if (last.has(e.order) && e.at - last.get(e.order) < windowSeconds) continue;
        last.set(e.order, e.at);
      }
      totals.set(e.order, (totals.get(e.order) || 0) + e.quantity);
      booked++;
    }
    return {totals, booked, conflicts};
  }
  function compare(orders, delay, conflict, windowSeconds) {
    const {expected, deliveries} = scenario(orders, delay, conflict);
    const results = {};
    for (const mode of ['append', 'window', 'keyed']) {
      const {totals, booked, conflicts} = process(deliveries, mode, windowSeconds);
      let wrong = 0, error = 0;
      for (const [order, quantity] of expected) {
        const delta = Math.abs((totals.get(order) || 0) - quantity);
        if (delta) wrong++;
        error += delta;
      }
      results[mode] = {booked, conflicts, wrong, error};
    }
    return {orders, events: orders * 3, deliveries: deliveries.length,
      expectedQuantity: [...expected.values()].reduce((a, b) => a + b, 0), results};
  }
  return {scenario, process, compare};
});
