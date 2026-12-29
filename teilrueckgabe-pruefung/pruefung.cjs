'use strict';

// Teaching example for declared, uniform allocations. No ERP connection.
function review(input) {
  const fail = reason => { throw new Error(reason); };
  const positive = n => Number.isSafeInteger(n) && n > 0;
  const identifier = s => typeof s === 'string' && /^[A-Z0-9][A-Z0-9-]*$/.test(s);
  if (!input || !Array.isArray(input.consumptions) || !Array.isArray(input.manufactures) ||
      !Array.isArray(input.returns)) fail('invalid_input');
  const consumption = new Map(), manufacture = new Map(), returns = new Set();
  for (const row of input.consumptions) {
    if (!row || !identifier(row.id) || !identifier(row.lot) || !positive(row.grams) ||
        !Number.isSafeInteger(row.centsPerKg) || row.centsPerKg < 0 ||
        !Number.isSafeInteger(row.grams * row.centsPerKg) || consumption.has(row.id)) fail('invalid_consumption');
    consumption.set(row.id, { ...row, assigned: 0 });
  }
  for (const row of input.manufactures) {
    if (!row || !identifier(row.id) || !positive(row.units) || row.uniform !== true ||
        !Array.isArray(row.allocations) || !row.allocations.length || manufacture.has(row.id)) fail('invalid_manufacture');
    const seen = new Set();
    const allocations = row.allocations.map(a => {
      if (!a || !consumption.has(a.consumptionId) || !positive(a.grams) ||
          seen.has(a.consumptionId) || a.grams % row.units !== 0) fail('invalid_allocation');
      seen.add(a.consumptionId);
      const source = consumption.get(a.consumptionId);
      source.assigned += a.grams;
      if (!Number.isSafeInteger(source.assigned) || source.assigned > source.grams) fail('overallocated');
      return { source, grams: a.grams };
    });
    manufacture.set(row.id, { units: row.units, returned: 0, allocations });
  }
  const results = [];
  for (const row of input.returns) {
    if (!row || !identifier(row.id) || returns.has(row.id) || !manufacture.has(row.manufactureId) ||
        !positive(row.units)) fail('invalid_return');
    returns.add(row.id);
    const source = manufacture.get(row.manufactureId);
    source.returned += row.units;
    if (!Number.isSafeInteger(source.returned) || source.returned > source.units) fail('excess_return');
    results.push({ id: row.id, manufactureId: row.manufactureId, materials: source.allocations.map(a => {
      const grams = (a.grams / source.units) * row.units;
      const valueNumerator = grams * a.source.centsPerKg;
      if (!Number.isSafeInteger(valueNumerator)) fail('value_overflow');
      return { consumptionId: a.source.id, lot: a.source.lot, grams,
        valueCentsNumerator: valueNumerator, valueCentsDenominator: 1000 };
    }) });
  }
  return { returns: results, unassigned: [...consumption.values()].map(s =>
    ({ consumptionId: s.id, grams: s.grams - s.assigned })).filter(s => s.grams > 0) };
}
module.exports = { review };
if (require.main === module) {
  const fs = require('node:fs');
  if (!process.argv[2]) { console.error('Usage: node pruefung.cjs demo.json'); process.exitCode = 2; }
  else {
    try { console.log(JSON.stringify(review(JSON.parse(fs.readFileSync(process.argv[2], 'utf8'))), null, 2)); }
    catch (error) { console.error(JSON.stringify({ decision: 'review', reason: error.message })); process.exitCode = 1; }
  }
}
