'use strict';

// © 2026 Anesda Nord UG (haftungsbeschränkt). Siehe ../NOTICE.md.
const { analyse, Eingabefehler, MAX_BYTES } = require('../chargen-pruefung/pruefung.cjs');

function pruefe(input, quelle) {
  const requireRule = (ok, code) => { if (!ok) throw new Eingabefehler(code); };
  requireRule(input && typeof input === 'object' && !Array.isArray(input)
    && Object.keys(input).sort().join('|') === 'graph|lieferstatus', 'struktur_ungueltig');
  const result = analyse(input.graph, quelle, 'vorwaerts');
  const reachable = new Set(result.bekannte_verwendung.map(x => x.id));
  const deliveries = input.graph.chargen.filter(x => x.art === 'lieferung');
  const ids = new Set(deliveries.map(x => x.id));
  requireRule(Array.isArray(input.lieferstatus) && input.lieferstatus.length <= 200, 'statusliste_ungueltig');
  const states = new Map();
  for (const row of input.lieferstatus) {
    requireRule(row && typeof row === 'object' && !Array.isArray(row)
      && Object.keys(row).sort().join('|') === 'id|status'
      && ids.has(row.id) && ['geliefert', 'offen', 'unbekannt'].includes(row.status), 'lieferstatus_ungueltig');
    requireRule(!states.has(row.id), 'doppelter_lieferstatus');
    states.set(row.id, row.status);
  }
  return {
    kind: 'HYPOTHETISCH', quelle, vollstaendigkeit: 'nicht_bewiesen',
    hinweis: 'Nur dokumentierte Wege und angegebener Lieferstatus. Keine Freigabe, Sperre oder reale Rückrufentscheidung.',
    lieferungen: deliveries.sort((a, b) => a.id.localeCompare(b.id, 'en')).map(({ id }) => {
      const status = states.get(id) ?? 'unbekannt';
      const einordnung = !reachable.has(id) ? 'verknuepfung_nicht_belegt'
        : status === 'geliefert' ? 'gelieferte_menge_pruefen'
        : status === 'offen' ? 'offene_lieferung_pruefen' : 'lieferstatus_klaeren';
      return { id, status, einordnung };
    })
  };
}

module.exports = { pruefe };

if (require.main === module) {
  const fs = require('node:fs');
  try {
    const args = process.argv.slice(2);
    if (args.length !== 2) throw new Eingabefehler('aufruf_ungueltig');
    const stat = fs.statSync(args[0]);
    if (!stat.isFile() || stat.size > MAX_BYTES) throw new Eingabefehler('dateigroesse_ungueltig');
    const bytes = fs.readFileSync(args[0]);
    if (bytes.length > MAX_BYTES) throw new Eingabefehler('dateigroesse_ungueltig');
    let input;
    try { input = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes)); }
    catch { throw new Eingabefehler('utf8_json_ungueltig'); }
    process.stdout.write(JSON.stringify(pruefe(input, args[1]), null, 2) + '\n');
  } catch (error) {
    process.stderr.write(JSON.stringify({ fehler: error instanceof Eingabefehler ? error.code : 'datei_nicht_lesbar', ergebnis: 'nicht_erstellt' }) + '\n');
    process.exitCode = 2;
  }
}
