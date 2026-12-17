'use strict';

// © 2026 Anesda Nord UG (haftungsbeschränkt). Siehe ../NOTICE.md.
const MAX_BYTES = 131072;
function pruefe(input) {
  const requireRule = (ok, code) => { if (!ok) throw new Error(code); };
  const id = x => typeof x === 'string' && /^DEMO-[A-Z0-9-]{1,60}$/.test(x);
  const keys = (x, expected) => x && typeof x === 'object' && !Array.isArray(x)
    && Object.keys(x).sort().join('|') === expected;
  requireRule(keys(input, 'kind|load|scans') && input.kind === 'HYPOTHETISCH', 'struktur');
  requireRule(keys(input.load, 'id|units') && id(input.load.id)
    && Array.isArray(input.load.units) && input.load.units.length > 0
    && input.load.units.length <= 1000 && input.load.units.every(id), 'ladung');
  const expected = new Set(input.load.units);
  requireRule(expected.size === input.load.units.length, 'doppelte_soll_einheit');
  requireRule(Array.isArray(input.scans) && input.scans.length <= 2000, 'scans');
  const events = new Map(), loaded = new Set(), findings = [];
  for (const scan of input.scans) {
    requireRule(keys(scan, 'event|load|unit') && id(scan.event) && id(scan.load) && id(scan.unit), 'scan');
    const payload = JSON.stringify([scan.load, scan.unit]);
    if (events.has(scan.event)) {
      requireRule(events.get(scan.event) === payload, 'ereigniskonflikt');
      findings.push({ event: scan.event, art: 'wiederholung' });
      continue;
    }
    events.set(scan.event, payload);
    let art;
    if (scan.load !== input.load.id) art = 'andere_ladung';
    else if (!expected.has(scan.unit)) art = 'unerwartete_einheit';
    else if (loaded.has(scan.unit)) art = 'einheit_bereits_erfasst';
    else { loaded.add(scan.unit); art = 'soll_einheit_erfasst'; }
    findings.push({ event: scan.event, art });
  }
  const missing = [...expected].filter(x => !loaded.has(x)).sort();
  return { kind: input.kind, load: input.load.id, erfasst: [...loaded].sort(),
    fehlend: missing, befunde: findings, hinweis: 'Nur Scanabgleich, keine Ladefreigabe oder Buchung.' };
}
module.exports = { pruefe, MAX_BYTES };
if (require.main === module) {
  const fs = require('node:fs');
  try {
    const args = process.argv.slice(2);
    if (args.length !== 1) throw new Error('aufruf');
    const stat = fs.statSync(args[0]);
    if (!stat.isFile() || stat.size > MAX_BYTES) throw new Error('dateigroesse');
    const bytes = fs.readFileSync(args[0]);
    if (bytes.length > MAX_BYTES) throw new Error('dateigroesse');
    let input;
    try { input = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes)); }
    catch { throw new Error('json'); }
    process.stdout.write(JSON.stringify(pruefe(input), null, 2) + '\n');
  } catch (error) {
    const allowed = ['aufruf','dateigroesse','json','struktur','ladung','doppelte_soll_einheit','scans','scan','ereigniskonflikt'];
    process.stderr.write(JSON.stringify({ fehler: allowed.includes(error.message) ? error.message : 'datei', ergebnis: 'nicht_erstellt' }) + '\n');
    process.exitCode = 2;
  }
}
