'use strict';

// Fictional document references only. This function never releases stock.
function zuordnen(input) {
  const required = ['beleg', 'zeile', 'artikel', 'charge'];
  const valid = (r, fields) => r && typeof r === 'object' &&
    fields.every(k => typeof r[k] === 'string' && r[k].trim() === r[k] && r[k].length > 0);
  if (!input || !Array.isArray(input.zeilen) || !Array.isArray(input.pruefungen) ||
      input.zeilen.length > 500 || input.pruefungen.length > 500)
    throw new Error('Erwartet werden höchstens 500 Zeilen und 500 Prüfbelege.');
  if (!input.zeilen.every(r => valid(r, required) && Number.isFinite(r.menge) &&
      r.menge > 0 && valid(r, ['einheit'])) ||
      !input.pruefungen.every(r => valid(r, ['id', ...required, 'status']) &&
        ['offen', 'bestaetigt', 'storniert'].includes(r.status)))
    throw new Error('Pflichtfelder, Mengen und Prüfstatus müssen vollständig und gültig sein.');
  const key = (r, fields) => JSON.stringify(fields.map(k => r[k]));
  const rowKey = r => key(r, ['beleg', 'zeile']);
  const rowCounts = new Map(), ids = new Map();
  for (const r of input.zeilen) rowCounts.set(rowKey(r), (rowCounts.get(rowKey(r)) || 0) + 1);
  for (const p of input.pruefungen) {
    const signature = key(p, [...required, 'status']);
    if (!ids.has(p.id)) ids.set(p.id, new Set());
    ids.get(p.id).add(signature);
  }
  const used = new Set();
  const zeilen = input.zeilen.map(r => {
    const candidates = input.pruefungen.filter(p => rowKey(p) === rowKey(r));
    const exact = candidates.filter(p => key(p, required) === key(r, required));
    const active = [...new Map(exact.filter(p => p.status !== 'storniert').map(p => [p.id, p])).values()];
    let status, grund;
    if (rowCounts.get(rowKey(r)) !== 1) [status, grund] = ['offen', 'Belegzeile mehrfach vorhanden'];
    else if (candidates.some(p => ids.get(p.id).size > 1)) [status, grund] = ['offen', 'Prüf-ID widersprüchlich'];
    else if (active.length > 1) [status, grund] = ['offen', 'Mehrere aktive Prüfbelege'];
    else if (active.length === 0) [status, grund] = ['offen', 'Kein aktiver Prüfbeleg mit passender Charge und Artikel'];
    else {
      status = active[0].status === 'bestaetigt' ? 'zugeordnet' : 'offen';
      grund = status === 'zugeordnet' ? 'Referenz und bestätigter Prüfstatus passen' : 'Prüfung noch offen';
      used.add(active[0].id);
    }
    return {...r, status, grund, pruefId: active.length === 1 && rowCounts.get(rowKey(r)) === 1 &&
      !candidates.some(p => ids.get(p.id).size > 1) ? active[0].id : null};
  });
  return {zeilen, nichtVerwendetePruefIds: [...ids.keys()].filter(id => !used.has(id))};
}

if (typeof module !== 'undefined') module.exports = {zuordnen};
