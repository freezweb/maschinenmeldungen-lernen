/* Anesda Nord: offline quotation-to-production example. */
function pruefeTeilbestellungen(angebot, bestellungen) {
  const validId = x => typeof x === 'string' && x.trim().length > 0;
  const quantity = x => Number.isSafeInteger(x) && x > 0;
  if (!angebot || !validId(angebot.id) || !quantity(angebot.revision) ||
      !quantity(angebot.menge) || !Array.isArray(bestellungen)) {
    throw new Error('Angebot oder Bestellliste ungültig.');
  }
  const groups = new Map(), errors = [];
  for (const [index, order] of bestellungen.entries()) {
    if (!order || !validId(order.id)) {
      errors.push({index, grund: 'Bestellkennung fehlt'});
      continue;
    }
    if (!groups.has(order.id)) groups.set(order.id, []);
    groups.get(order.id).push(order);
  }
  const rows = [], candidates = [];
  for (const [id, entries] of groups) {
    const first = entries[0];
    const signature = o => JSON.stringify([o.angebot, o.revision, o.menge, o.anzahlung]);
    const row = {id, wiederholungen: entries.length - 1, status: 'offen'};
    rows.push(row);
    if (entries.some(o => signature(o) !== signature(first))) {
      row.grund = 'Widersprüchliche Bestellkennung';
    } else if (first.angebot !== angebot.id || first.revision !== angebot.revision) {
      row.grund = 'Angebot oder Stand stimmt nicht';
    } else if (!quantity(first.menge) || !['offen', 'bestaetigt'].includes(first.anzahlung)) {
      row.grund = 'Menge oder Anzahlungsstatus ungültig';
    } else {
      row.menge = first.menge;
      candidates.push({row, order: first});
    }
  }
  const total = candidates.reduce((n, c) => n + c.order.menge, 0);
  if (!Number.isSafeInteger(total) || total > angebot.menge) {
    for (const c of candidates) c.row.grund = 'Bestellungen überschreiten die Angebotsmenge';
  } else if (errors.length || rows.some(r => r.grund)) {
    for (const c of candidates) c.row.grund = 'Weitere Bestellungen sind ungeklärt';
  } else {
    for (const c of candidates) {
      c.row.status = c.order.anzahlung === 'bestaetigt' ? 'fertigung_vorschau' : 'anzahlung_offen';
    }
  }
  const unresolved = errors.length > 0 || rows.some(r => r.status === 'offen');
  const accepted = rows.filter(r => r.status !== 'offen');
  return {
    rows, errors, klaerung: unresolved,
    rest: unresolved ? null : angebot.menge - total,
    fertigungsVorschau: unresolved ? null : accepted.filter(r => r.status === 'fertigung_vorschau').reduce((n,r) => n+r.menge, 0)
  };
}
if (typeof module !== 'undefined' && module.exports) module.exports = {pruefeTeilbestellungen};
