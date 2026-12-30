'use strict';

// Offline teaching model. It does not query ERPNext or decide quality status.
function linkInspections(movements, inspections) {
  if (!Array.isArray(movements) || !Array.isArray(inspections)) throw new TypeError('Expected arrays');
  const required = ['reference_type', 'reference_name', 'item_code', 'batch_no'];
  const complete = x => x && required.every(k => typeof x[k] === 'string' && x[k].trim());
  const key = x => JSON.stringify(required.map(k => x[k]));
  const byKey = new Map();
  for (const i of inspections) {
    if (!complete(i) || typeof i.name !== 'string' || !i.name.trim()) continue;
    if (!byKey.has(key(i))) byKey.set(key(i), []);
    byKey.get(key(i)).push({name: i.name, status: i.status, docstatus: i.docstatus});
  }
  return movements.map(m => {
    if (!complete(m)) return {movement: m && m.name, state: 'incomplete_reference', inspections: []};
    const matches = byKey.get(key(m)) || [];
    return {movement: m.name, state: matches.length ? 'linked_for_review' : 'no_exact_link',
      inspections: matches.map(i => ({...i}))};
  });
}

if (typeof module !== 'undefined' && module.exports) module.exports = {linkInspections};
