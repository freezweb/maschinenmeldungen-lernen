'use strict';

// © 2026 Anesda Nord UG (haftungsbeschränkt). Siehe ../NOTICE.md.
// Rechenprüfung erfundener Bewegungen. Keine Buchung oder Bestandsfreigabe.
const { analyse: trace } = require('../chargen-pruefung/pruefung.cjs');
const MAX_BYTES = 131072;
const MAX_ROWS = 200;
const ID = /^DEMO-[A-Z0-9][A-Z0-9-]{0,40}$/;
const TYPES = new Set(['material', 'zwischenprodukt', 'fertigprodukt', 'lieferung']);
const ACTIONS = new Set(['eingang', 'mischen', 'teilen', 'verarbeiten', 'nacharbeiten', 'liefern']);
const UNITS = new Set(['kg', 'Stk']);
const compare = (a, b) => a < b ? -1 : a > b ? 1 : 0;

class Eingabefehler extends Error {
  constructor(code) { super(code); this.code = code; }
}
function rule(value, code) { if (!value) throw new Eingabefehler(code); }
function object(value, keys) {
  rule(value && typeof value === 'object' && !Array.isArray(value)
    && [Object.prototype, null].includes(Object.getPrototypeOf(value))
    && Object.keys(value).sort().join('|') === [...keys].sort().join('|'), 'struktur_ungueltig');
}
function list(value, nonempty = false) {
  rule(Array.isArray(value) && value.length <= MAX_ROWS
    && (!nonempty || value.length > 0), 'liste_ungueltig');
}
function identifier(value) {
  rule(typeof value === 'string' && value === value.trim() && ID.test(value), 'demo_kennung_erforderlich');
}
function quantity(value, unit, positive = true) {
  rule(typeof value === 'string' && value === value.trim()
    && /^(0|[1-9]\d{0,8})(?:\.\d{1,3})?$/.test(value), 'mengenformat_ungueltig');
  rule(unit !== 'Stk' || !value.includes('.'), 'stueckzahl_muss_ganz_sein');
  const [whole, fraction = ''] = value.split('.');
  const n = BigInt(whole) * 1000n + BigInt(fraction.padEnd(3, '0'));
  rule(!positive || n > 0n, 'positive_menge_erforderlich');
  return n;
}
function format(n, unit) {
  return unit === 'Stk' ? String(n / 1000n) : `${n / 1000n}.${String(n % 1000n).padStart(3, '0')}`;
}

function analyse(input, query) {
  object(input, ['kind', 'chargen', 'vorgaenge']);
  rule(input.kind === 'HYPOTHETISCH', 'hypothetisch_marker_erforderlich');
  list(input.chargen, true); list(input.vorgaenge, true);
  const nodes = new Map();
  for (const row of input.chargen) {
    object(row, ['id', 'art', 'einheit']); identifier(row.id);
    rule(TYPES.has(row.art), 'chargenart_ungueltig'); rule(UNITS.has(row.einheit), 'einheit_ungueltig');
    rule(!nodes.has(row.id), 'doppelte_chargenkennung');
    nodes.set(row.id, { ...row, zugang: 0n, abgang: 0n, rest: 0n });
  }
  if (query !== undefined) { identifier(query); rule(nodes.has(query), 'unbekannte_abfragekennung'); }
  const ids = new Set(nodes.keys()), sequences = new Set(), producers = new Set(), operations = [];
  for (const row of input.vorgaenge) {
    object(row, ['id', 'folge', 'art', 'eingang', 'ausgang', 'ausschuss']); identifier(row.id);
    rule(!ids.has(row.id), 'doppelte_vorgangskennung'); ids.add(row.id);
    rule(Number.isSafeInteger(row.folge) && row.folge > 0 && row.folge <= 100000, 'folge_ungueltig');
    rule(!sequences.has(row.folge), 'doppelte_folge'); sequences.add(row.folge);
    rule(ACTIONS.has(row.art), 'vorgangsart_ungueltig'); list(row.eingang); list(row.ausgang, true);
    const units = new Set();
    for (const refs of [row.eingang, row.ausgang]) {
      const seen = new Set();
      for (const ref of refs) {
        object(ref, ['charge', 'menge']); identifier(ref.charge);
        rule(nodes.has(ref.charge), 'unbekannte_chargenreferenz');
        rule(!seen.has(ref.charge), 'doppelte_verknuepfung'); seen.add(ref.charge);
        units.add(nodes.get(ref.charge).einheit);
      }
    }
    rule(units.size === 1, 'einheiten_nicht_vereinbar'); const unit = [...units][0];
    const incoming = row.eingang.map(ref => ({ id: ref.charge, n: quantity(ref.menge, unit) }));
    const outgoing = row.ausgang.map(ref => ({ id: ref.charge, n: quantity(ref.menge, unit) }));
    const scrap = quantity(row.ausschuss, unit, false);
    rule(!incoming.some(a => outgoing.some(b => a.id === b.id)), 'gleiche_ein_und_ausgangscharge');
    rule(!incoming.some(a => nodes.get(a.id).art === 'lieferung'), 'lieferung_ist_endpunkt');
    for (const out of outgoing) {
      rule(!producers.has(out.id), 'mehrdeutiger_ursprung'); producers.add(out.id);
      rule((nodes.get(out.id).art === 'lieferung') === (row.art === 'liefern'), 'lieferungsart_ungueltig');
    }
    if (row.art === 'eingang') {
      rule(incoming.length === 0 && outgoing.length === 1 && scrap === 0n, 'wareneingang_ungueltig');
    } else {
      rule(incoming.length > 0, 'eingang_erforderlich');
      if (row.art === 'mischen') rule(incoming.length >= 2 && outgoing.length === 1, 'mischform_ungueltig');
      if (row.art === 'teilen') rule(incoming.length === 1 && outgoing.length >= 2, 'teilform_ungueltig');
      if (row.art === 'nacharbeiten') rule(outgoing.length === 1, 'nacharbeitsform_ungueltig');
      if (row.art === 'liefern') rule(outgoing.length === 1 && scrap === 0n, 'lieferform_ungueltig');
      const total = refs => refs.reduce((sum, ref) => sum + ref.n, 0n);
      rule(total(incoming) === total(outgoing) + scrap, 'mengenbilanz_widerspruechlich');
    }
    operations.push({ ...row, unit, incoming, outgoing, scrap });
  }
  rule(producers.size === nodes.size, 'chargenursprung_fehlt');
  const totals = new Map();
  for (const op of operations.sort((a, b) => a.folge - b.folge)) {
    if (!totals.has(op.unit)) totals.set(op.unit, { eingang: 0n, lieferung: 0n, ausschuss: 0n, rest: 0n });
    const unitTotal = totals.get(op.unit);
    // Prüfen, bevor diese gesamte Bewegung in der lokalen Vorschau berücksichtigt wird.
    for (const ref of op.incoming) rule(nodes.get(ref.id).rest >= ref.n, 'mengenbestand_unzureichend');
    for (const ref of op.incoming) {
      const node = nodes.get(ref.id); node.rest -= ref.n; node.abgang += ref.n;
    }
    for (const ref of op.outgoing) {
      const node = nodes.get(ref.id); node.rest += ref.n; node.zugang += ref.n;
    }
    if (op.art === 'eingang') unitTotal.eingang += op.outgoing[0].n;
    if (op.art === 'liefern') unitTotal.lieferung += op.outgoing[0].n;
    unitTotal.ausschuss += op.scrap;
  }
  const rows = [...nodes.values()].sort((a, b) => compare(a.id, b.id));
  for (const node of rows) if (node.art !== 'lieferung') totals.get(node.einheit).rest += node.rest;
  for (const t of totals.values()) rule(t.eingang === t.lieferung + t.ausschuss + t.rest, 'gesamtbilanz_widerspruechlich');
  const result = {
    kind: 'HYPOTHETISCH', modus: 'rechnerische_bewegungsbilanz', vollstaendigkeit: 'nicht_bewiesen',
    hinweis: 'Nur angegebene Bewegungen in expliziter Folge. Keine realen Bestände, Materialverträglichkeit, Umrechnung, Qualität, Freigabe oder Rückrufentscheidung.',
    einheiten: [...totals].sort(([a], [b]) => compare(a, b)).map(([unit, t]) => ({
      einheit: unit, angegebener_eingang: format(t.eingang, unit), zugeordnete_lieferungen: format(t.lieferung, unit),
      angegebener_ausschuss: format(t.ausschuss, unit), rechnerisch_unverwendet: format(t.rest, unit),
    })),
    chargen_bilanz: rows.map(node => ({ id: node.id, art: node.art, einheit: node.einheit,
      angegebener_zugang: format(node.zugang, node.einheit), angegebener_abgang: format(node.abgang, node.einheit),
      rechnerische_differenz: format(node.rest, node.einheit),
    })),
  };
  if (query !== undefined) {
    result.nachverfolgung = trace({ kind: 'HYPOTHETISCH', chargen: rows.map(({ id, art }) => ({ id, art })),
      vorgaenge: operations.filter(op => op.art !== 'eingang').map(op => ({ id: op.id, art: op.art,
        eingang: op.incoming.map(ref => ref.id), ausgang: op.outgoing.map(ref => ref.id) })),
    }, query);
  }
  return result;
}
module.exports = { analyse, Eingabefehler, MAX_BYTES };

if (require.main === module) {
  const fs = require('node:fs');
  try {
    const args = process.argv.slice(2); rule(args.length === 1 || args.length === 2, 'aufruf_ungueltig');
    const stat = fs.statSync(args[0]); rule(stat.isFile() && stat.size <= MAX_BYTES, 'dateigroesse_ungueltig');
    const raw = fs.readFileSync(args[0]); rule(raw.length <= MAX_BYTES, 'dateigroesse_ungueltig');
    let input;
    try { input = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(raw)); }
    catch { throw new Eingabefehler('utf8_json_ungueltig'); }
    process.stdout.write(JSON.stringify(analyse(input, args[1]), null, 2) + '\n');
  } catch (error) {
    process.stderr.write(JSON.stringify({ fehler: error instanceof Eingabefehler ? error.code : 'datei_nicht_lesbar', ergebnis: 'nicht_erstellt' }) + '\n');
    process.exitCode = 2;
  }
}
