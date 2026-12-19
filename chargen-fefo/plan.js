/* © 2026 Anesda Nord. Lernbeispiel, keine Lagerbuchung. */
"use strict";
function plan(input) {
  const fail = message => { throw new Error(message); };
  const date = value => {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const d = new Date(value + "T00:00:00Z");
    return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value;
  };
  const quantity = n => Number.isSafeInteger(n) && n >= 0;
  const id = s => typeof s === "string" && /^DEMO-[A-Z0-9-]+$/.test(s);
  if (!input || input.kind !== "HYPOTHETISCH" || !date(input.planDate) || !id(input.material) ||
      !quantity(input.requiredG) || input.requiredG === 0 || !Array.isArray(input.lots) || input.lots.length > 200)
    fail("Ungültiger Beispielauftrag.");
  const seen = new Set();
  for (const lot of input.lots) {
    if (!lot || !id(lot.id) || seen.has(lot.id) || !id(lot.material) ||
        !date(lot.received) || !date(lot.usableThrough) || lot.received > lot.usableThrough ||
        !quantity(lot.onHandG) || !quantity(lot.reservedG) || lot.reservedG > lot.onHandG ||
        !["released", "hold"].includes(lot.status)) fail("Ungültige oder doppelte Charge.");
    seen.add(lot.id);
  }
  const excluded = [], eligible = [];
  for (const lot of input.lots) {
    const reason = lot.material !== input.material ? "anderes Material" :
      lot.status !== "released" ? "gesperrt" : lot.received > input.planDate ? "noch nicht eingegangen" :
      lot.usableThrough < input.planDate ? "Verwendbarkeit abgelaufen" :
      lot.onHandG === lot.reservedG ? "keine freie Menge" : null;
    if (reason) excluded.push({id: lot.id, reason});
    else eligible.push(lot);
  }
  eligible.sort((a, b) => a.usableThrough.localeCompare(b.usableThrough) ||
    a.received.localeCompare(b.received) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  let remainingG = input.requiredG;
  const allocations = [];
  for (const lot of eligible) {
    if (!remainingG) break;
    const takeG = Math.min(remainingG, lot.onHandG - lot.reservedG);
    allocations.push({id: lot.id, usableThrough: lot.usableThrough, takeG});
    remainingG -= takeG;
  }
  return {allocations, remainingG, excluded};
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = {plan};
}
