"use strict";
function validateBatch(rows) {
  const accepted = [], review = [];
  if (!Array.isArray(rows) || rows.length > 100)
    return { accepted, review: [{ reason: "Expected an array of at most 100 records" }] };
  const groups = new Map();
  const id = v => typeof v === "string" && /^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/.test(v);
  for (let index = 0; index < rows.length; index++) {
    const r = rows[index];
    if (!r || typeof r !== "object" || !id(r.machine) || !id(r.eventId)) {
      review.push({ index, reason: "Missing or invalid identity" }); continue;
    }
    const key = JSON.stringify([r.machine, r.eventId]);
    if (!groups.has(key)) groups.set(key, []);
    const timeOK = typeof r.time === "string" && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(r.time)
      && Number.isFinite(Date.parse(r.time)) && new Date(r.time).toISOString() === r.time;
    const valid = id(r.order) && id(r.batch) && timeOK && Number.isSafeInteger(r.quantity)
      && r.quantity > 0 && r.unit === "piece";
    const record = valid ? { machine:r.machine, eventId:r.eventId, order:r.order,
      batch:r.batch, time:r.time, quantity:r.quantity, unit:r.unit } : null;
    groups.get(key).push({ index, record });
  }
  for (const entries of groups.values()) {
    const signatures = new Set(entries.filter(e => e.record).map(e => JSON.stringify(e.record)));
    if (entries.some(e => !e.record) || signatures.size !== 1) {
      for (const e of entries) review.push({ index:e.index, reason:"Invalid or conflicting event identity" });
      continue;
    }
    accepted.push({ index:entries[0].index, record:entries[0].record });
    for (const e of entries.slice(1)) review.push({ index:e.index, reason:"Identical repeat" });
  }
  return { accepted, review };
}
module.exports = { validateBatch };
