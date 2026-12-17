// Offline teaching example. No network access or postings.
const fs = require('node:fs');
const { isDeepStrictEqual } = require('node:util');

function index(rows) {
  if (!Array.isArray(rows)) throw new Error('Liste erwartet');
  const groups = new Map();
  for (const r of rows) {
    if (!r || Object.keys(r).sort().join(',') !== 'event,lot,order,period,quantity,revision,unit' ||
        !['event','lot','order','period','unit'].every(k => typeof r[k] === 'string' && /^DEMO-[A-Z0-9-]+$/.test(r[k])) ||
        !Number.isSafeInteger(r.revision) || r.revision < 1 || r.revision > 10000 ||
        !Number.isSafeInteger(r.quantity) || r.quantity < 0 || r.quantity > 1000000)
      throw new Error('Ungültiger Beispieldatensatz');
    let g = groups.get(r.event);
    if (!g) groups.set(r.event, g = { revisions: new Map(), conflict: false });
    const old = g.revisions.get(r.revision);
    if (old && !isDeepStrictEqual(old, r)) g.conflict = true;
    else if (!old) g.revisions.set(r.revision, r);
  }
  const result = new Map();
  for (const [event, g] of groups) {
    const revisions = [...g.revisions.keys()].sort((a,b) => a-b);
    const complete = revisions.every((v,i) => v === i+1);
    result.set(event, { valid: !g.conflict && complete,
      row: g.revisions.get(revisions.at(-1)) });
  }
  return result;
}

function reconcile(input) {
  if (!input || input.kind !== 'HYPOTHETISCH') throw new Error('Beispielkennzeichnung fehlt');
  const left = index(input.fertigung), right = index(input.erp);
  return [...new Set([...left.keys(), ...right.keys()])].sort().map(event => {
    const a = left.get(event), b = right.get(event);
    let status;
    if ((a && !a.valid) || (b && !b.valid)) status = 'Verlauf klaeren';
    else if (!a) status = 'Nur ERP';
    else if (!b) status = 'Nur Fertigung';
    else if (isDeepStrictEqual(a.row, b.row)) status = 'Gleich';
    else status = 'Stand oder Zuordnung klaeren';
    return { event, status, fertigung: a?.row ?? null, erp: b?.row ?? null };
  });
}

module.exports = { reconcile };
if (require.main === module) {
  try {
    const result = reconcile(JSON.parse(fs.readFileSync(process.argv[2], 'utf8')));
    console.log(JSON.stringify(result, null, 2));
    if (result.some(r => r.status !== 'Gleich')) process.exitCode = 1;
  } catch (e) { console.error(e.message); process.exitCode = 2; }
}
