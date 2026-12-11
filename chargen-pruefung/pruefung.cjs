'use strict';

// © 2026 Anesda Nord UG (haftungsbeschränkt). Siehe ../NOTICE.md.
// Eigenständiges Offline-Lernbeispiel; nur ausdrücklich angegebene Beziehungen.
const MAX_BYTES = 131072;
const MAX_ROWS = 200;
const ID = /^DEMO-[A-Z0-9][A-Z0-9-]{0,40}$/;
const TYPES = new Set(['material', 'zwischenprodukt', 'fertigprodukt', 'lieferung']);
const ACTIONS = new Set(['mischen', 'teilen', 'verarbeiten', 'nacharbeiten', 'liefern']);
const DIRECTIONS = new Set(['beide', 'vorwaerts', 'rueckwaerts']);
const compare = (a, b) => a < b ? -1 : a > b ? 1 : 0;

class Eingabefehler extends Error {
  constructor(code) { super(code); this.code = code; }
}
function requireRule(value, code) {
  if (!value) throw new Eingabefehler(code);
}
function object(value, keys) {
  requireRule(value && typeof value === 'object' && !Array.isArray(value)
    && [Object.prototype, null].includes(Object.getPrototypeOf(value))
    && Object.keys(value).sort().join('|') === [...keys].sort().join('|'), 'struktur_ungueltig');
}
function list(value, nonempty = false) {
  requireRule(Array.isArray(value) && value.length <= MAX_ROWS
    && (!nonempty || value.length > 0), 'liste_ungueltig');
}
function identifier(value) {
  requireRule(typeof value === 'string' && value === value.trim() && ID.test(value), 'demo_kennung_erforderlich');
}

function analyse(input, query, direction = 'beide') {
  object(input, ['kind', 'chargen', 'vorgaenge']);
  requireRule(input.kind === 'HYPOTHETISCH', 'hypothetisch_marker_erforderlich');
  requireRule(DIRECTIONS.has(direction), 'richtung_ungueltig');
  identifier(query);
  list(input.chargen, true); list(input.vorgaenge);
  const nodes = new Map();
  for (const row of input.chargen) {
    object(row, ['id', 'art']); identifier(row.id);
    requireRule(TYPES.has(row.art), 'chargenart_ungueltig');
    requireRule(!nodes.has(row.id), 'doppelte_chargenkennung');
    nodes.set(row.id, row.art);
  }
  requireRule(nodes.has(query), 'unbekannte_abfragekennung');
  const forward = new Map([...nodes.keys()].map(id => [id, new Set()]));
  const backward = new Map([...nodes.keys()].map(id => [id, new Set()]));
  const operationIds = new Set();
  const producers = new Map();
  for (const row of input.vorgaenge) {
    object(row, ['id', 'art', 'eingang', 'ausgang']); identifier(row.id);
    requireRule(ACTIONS.has(row.art), 'vorgangsart_ungueltig');
    requireRule(!operationIds.has(row.id) && !nodes.has(row.id), 'doppelte_vorgangskennung');
    operationIds.add(row.id);
    list(row.eingang, true); list(row.ausgang, true);
    for (const refs of [row.eingang, row.ausgang]) {
      requireRule(new Set(refs).size === refs.length, 'doppelte_verknuepfung');
      for (const id of refs) {
        identifier(id); requireRule(nodes.has(id), 'unbekannte_chargenreferenz');
      }
    }
    for (const out of row.ausgang) {
      requireRule(!producers.has(out), 'mehrdeutiger_ursprung');
      producers.set(out, row.id);
      for (const src of row.eingang) {
        forward.get(src).add(out); backward.get(out).add(src);
      }
    }
  }
  // Auch Zyklen außerhalb der abgefragten Teilkette verhindern ein Ergebnis.
  const degrees = new Map([...backward].map(([id, parents]) => [id, parents.size]));
  const queue = [...degrees].filter(([, n]) => n === 0).map(([id]) => id);
  let processed = 0;
  for (let i = 0; i < queue.length; i++) {
    processed++;
    for (const next of forward.get(queue[i])) {
      degrees.set(next, degrees.get(next) - 1);
      if (degrees.get(next) === 0) queue.push(next);
    }
  }
  requireRule(processed === nodes.size, 'zyklus_in_verknuepfungen');

  function reachable(edges) {
    const seen = new Set(); const todo = [query];
    for (let i = 0; i < todo.length; i++) {
      for (const next of edges.get(todo[i])) {
        if (!seen.has(next)) { seen.add(next); todo.push(next); }
      }
    }
    return [...seen].sort(compare).map(id => ({ id, art: nodes.get(id) }));
  }
  const result = {
    kind: 'HYPOTHETISCH', modus: 'bekannte_beziehungen',
    abfrage: { id: query, art: nodes.get(query), richtung: direction },
    vollstaendigkeit: 'nicht_bewiesen',
    hinweis: 'Nur angegebene Beziehungen. Fehlende Vorgänge, Mengen, Zeitfolge, Qualität und reale Rückrufbetroffenheit werden nicht bewertet.',
  };
  if (direction !== 'vorwaerts') result.bekannte_herkunft = reachable(backward);
  if (direction !== 'rueckwaerts') result.bekannte_verwendung = reachable(forward);
  return result;
}

module.exports = { analyse, Eingabefehler, MAX_BYTES };

if (require.main === module) {
  const fs = require('node:fs');
  try {
    const args = process.argv.slice(2);
    requireRule(args.length === 2 || args.length === 3, 'aufruf_ungueltig');
    const stat = fs.statSync(args[0]);
    requireRule(stat.isFile() && stat.size <= MAX_BYTES, 'dateigroesse_ungueltig');
    const raw = fs.readFileSync(args[0]);
    requireRule(raw.length <= MAX_BYTES, 'dateigroesse_ungueltig');
    let input;
    try { input = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(raw)); }
    catch { throw new Eingabefehler('utf8_json_ungueltig'); }
    process.stdout.write(JSON.stringify(analyse(input, args[1], args[2]), null, 2) + '\n');
  } catch (error) {
    const code = error instanceof Eingabefehler ? error.code : 'datei_nicht_lesbar';
    process.stderr.write(JSON.stringify({ fehler: code, ergebnis: 'nicht_erstellt' }) + '\n');
    process.exitCode = 2;
  }
}
