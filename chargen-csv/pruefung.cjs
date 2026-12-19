'use strict';
// © 2026 Anesda Nord UG (haftungsbeschränkt). Siehe ../NOTICE.md.
const { analyse, Eingabefehler, MAX_BYTES } = require('../chargen-pruefung/pruefung.cjs');
const columns = 'vorgang;art;eingang;eingang_art;ausgang;ausgang_art';
const id = /^DEMO-[A-Z0-9][A-Z0-9-]{0,40}$/;
const types = new Set(['material', 'zwischenprodukt', 'fertigprodukt', 'lieferung']);
const actions = new Set(['mischen', 'teilen', 'verarbeiten', 'nacharbeiten', 'liefern']);
function check(ok, code) { if (!ok) throw new Eingabefehler(code); }

// Eine Zeile ist eine ausdrücklich angegebene Beziehung, keine Mengenbuchung.
function fromCsv(text) {
  check(typeof text === 'string' && Buffer.byteLength(text, 'utf8') <= MAX_BYTES, 'dateigroesse_ungueltig');
  const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/);
  if (lines.at(-1) === '') lines.pop();
  check(lines.shift() === columns && lines.length > 0 && lines.length <= 200, 'kopf_oder_zeilenzahl_ungueltig');
  const lots = new Map(), operations = new Map();
  function addLot(key, type) {
    check(id.test(key) && types.has(type), 'chargenfeld_ungueltig');
    check(!lots.has(key) || lots.get(key) === type, 'widerspruechliche_chargenart');
    lots.set(key, type);
  }
  for (const line of lines) {
    const fields = line.split(';');
    check(fields.length === 6 && fields.every(s => s === s.trim()), 'zeile_ungueltig');
    const [op, action, input, inputType, output, outputType] = fields;
    check(id.test(op) && actions.has(action), 'vorgang_ungueltig');
    addLot(input, inputType); addLot(output, outputType);
    if (!operations.has(op)) operations.set(op, { id: op, art: action, inputs: new Set(), outputs: new Set(), pairs: new Set() });
    const row = operations.get(op);
    check(row.art === action, 'widerspruechliche_vorgangsart');
    const pair = input + '|' + output;
    check(!row.pairs.has(pair), 'doppelte_verknuepfung');
    row.inputs.add(input); row.outputs.add(output); row.pairs.add(pair);
  }
  const events = [...operations.values()].map(row => {
    // Das Basismodell verbindet alle Eingänge mit allen Ausgängen. Nur bei
    // vollständig angegebenen Paaren darf diese Vereinfachung gelten.
    check(row.inputs.size * row.outputs.size === row.pairs.size, 'unvollstaendige_paarzuordnung');
    return { id: row.id, art: row.art, eingang: [...row.inputs], ausgang: [...row.outputs] };
  });
  return { kind: 'HYPOTHETISCH', chargen: [...lots].map(([key, art]) => ({ id: key, art })), vorgaenge: events };
}
function analyseCsv(text, query, direction = 'beide') { return analyse(fromCsv(text), query, direction); }
module.exports = { fromCsv, analyseCsv, columns };

if (require.main === module) {
  try {
    const fs = require('node:fs');
    const args = process.argv.slice(2);
    check(args.length === 2 || args.length === 3, 'aufruf_ungueltig');
    const stat = fs.statSync(args[0]);
    check(stat.isFile() && stat.size <= MAX_BYTES, 'dateigroesse_ungueltig');
    const raw = fs.readFileSync(args[0]);
    check(raw.length <= MAX_BYTES, 'dateigroesse_ungueltig');
    let text;
    try { text = new TextDecoder('utf-8', { fatal: true }).decode(raw); }
    catch { throw new Eingabefehler('utf8_ungueltig'); }
    process.stdout.write(JSON.stringify(analyseCsv(text, args[1], args[2]), null, 2) + '\n');
  } catch (error) {
    process.stderr.write(JSON.stringify({ fehler: error instanceof Eingabefehler ? error.code : 'datei_nicht_lesbar', ergebnis: 'nicht_erstellt' }) + '\n');
    process.exitCode = 2;
  }
}
