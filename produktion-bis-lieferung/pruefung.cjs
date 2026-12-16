'use strict';
const { evaluate } = require('../fertigungsauftrag-uebergabe/core.cjs');
const { pruefen: rueckmelden } = require('../mehrchargen-rueckmeldung/pruefung.cjs');
const { pruefen: liefern } = require('../lieferchargen-zuordnung/pruefung.cjs');
const fs = require('node:fs');

// A single, fictional snapshot. No machine, inventory or ERP is contacted.
function pruefen(d) {
  if (!d || !d.uebergabe || !Array.isArray(d.empfang) || !Array.isArray(d.massenplaene)
      || !Array.isArray(d.eingaenge) || !Array.isArray(d.meldungen) || !Array.isArray(d.lieferungen))
    throw Error('Vollständiger Beispieldatensatz erforderlich.');
  if (!Array.isArray(d.uebergabe.known) || d.uebergabe.known.length)
    throw Error('Dieses Beispiel verarbeitet nur neu angebotene Auftragsstände.');
  const u = evaluate(d.uebergabe);
  const plans = new Map();
  for (const p of d.massenplaene) {
    if (!p || typeof p.schluessel !== 'string' || plans.has(p.schluessel)
        || !Number.isSafeInteger(p.ziel_g) || p.ziel_g <= 0)
      throw Error('Ungültiger oder doppelter Massenplan.');
    plans.set(p.schluessel, p.ziel_g);
  }
  const orders = u.envelopes.map(e => {
    const o = e.order, matches = d.empfang.filter(a => a && a.schluessel === e.idempotencyKey);
    const received = matches.length > 0 && matches.every(a => a.ziel === e.targetId && a.status === 'received');
    const targetG = plans.get(e.idempotencyKey);
    // Piece count is never converted to mass implicitly.
    if (!targetG) return null;
    return { id:o.orderId, revision:o.revision, machine:o.machineId, released:true, targetG,
      receipt: received ? { revision:o.revision, machine:o.machineId } : null };
  }).filter(Boolean);
  const r = rueckmelden({ orders, stock:d.eingaenge, reports:d.meldungen });
  const l = liefern({ chargen:r.accepted.map(a => ({ id:a.outputLot, menge_g:a.outputG })),
    lieferungen:d.lieferungen });
  const missingPlans = u.envelopes.filter(e => !plans.has(e.idempotencyKey)).map(e => e.idempotencyKey);
  const missingReceipts = orders.filter(o => !o.receipt).map(o => o.id + '@' + o.revision);
  const openShipments = Object.entries(l.lieferungen).filter(([,v]) => v.status === 'offen').map(([id]) => id);
  return { auftragsuebergabe:u.results, fehlendeMassenplaene:missingPlans,
    fehlendeEmpfaenge:missingReceipts, rueckmeldung:r, lieferzuordnung:l, offeneLieferungen:openShipments,
    pruefungenOhneOffenePunkte: !missingPlans.length && !missingReceipts.length && !u.results.some(x => x.state === 'klaeren')
      && r.complete && !openShipments.length,
    buchung:false, hinweis:'Lokale Vorschau; keine Bestandsbuchung oder physische Herkunftsprüfung.' };
}
module.exports = { pruefen };
if (require.main === module) {
  try {
    const file = process.argv[2] || require.resolve('./demo.json');
    console.log(JSON.stringify(pruefen(JSON.parse(fs.readFileSync(file, 'utf8'))), null, 2));
  } catch (e) { console.error(e.message); process.exitCode = 2; }
}
