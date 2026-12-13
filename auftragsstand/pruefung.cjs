'use strict';
// © 2026 Anesda Nord UG (haftungsbeschränkt). Siehe ../NOTICE.md.
// Reine Lernregeln für einen vollständigen erfundenen Verlauf, keine Buchung.
function pruefeAuftragsstand(input) {
  if (!input || input.beispiel !== 'HYPOTHETISCH' || input.auftrag !== 'DEMO-A10' ||
      !Array.isArray(input.staende) || !Array.isArray(input.meldungen) ||
      input.staende.length < 1 || input.staende.length > 20 || input.meldungen.length > 100) throw Error('Beispieleingabe ungueltig');
  const keys = (r, expected) => r && typeof r === 'object' && !Array.isArray(r) &&
    Object.keys(r).sort().join(',') === expected.slice().sort().join(',');
  const qty = n => Number.isSafeInteger(n) && n >= 0 && n <= 1000000;
  const revision = n => Number.isSafeInteger(n) && n >= 1 && n <= 10000;
  const states = new Map();
  for (const r of input.staende) {
    if (!keys(r,['revision','soll','freigegeben','empfangen','umgesetzt']) || !revision(r.revision) || !qty(r.soll) ||
        !['freigegeben','empfangen','umgesetzt'].every(k => typeof r[k] === 'boolean') ||
        (r.umgesetzt && (!r.empfangen || !r.freigegeben)) || states.has(r.revision)) throw Error('Auftragsstaende ungueltig');
    states.set(r.revision, r);
  }
  const approved = [...states.values()].filter(r => r.freigegeben).sort((a,b) => a.revision-b.revision);
  const current = approved.at(-1);
  const groups = new Map();
  for (const r of input.meldungen) {
    if (!keys(r,['id','revision','gut','ausschuss']) || typeof r.id !== 'string' ||
        !/^DEMO-M[0-9]{2}$/.test(r.id) || !revision(r.revision) || !qty(r.gut) || !qty(r.ausschuss)) throw Error('Meldung ungueltig');
    if (!groups.has(r.id)) groups.set(r.id, []);
    groups.get(r.id).push(r);
  }
  const sums = new Map(); const held = []; let repeats = 0;
  for (const [id, rows] of [...groups.entries()].sort(([a],[b]) => a.localeCompare(b))) {
    const r = rows[0];
    if (rows.some(x => x.revision !== r.revision || x.gut !== r.gut || x.ausschuss !== r.ausschuss)) {
      held.push({id,grund:'widerspruechliche_meldung'}); continue;
    }
    const state = states.get(r.revision);
    if (!state) { held.push({id,grund:'auftragsstand_unbekannt'}); continue; }
    if (!state.freigegeben || !state.umgesetzt) { held.push({id,grund:'stand_nicht_freigegeben_oder_umgesetzt'}); continue; }
    repeats += rows.length-1;
    if (!sums.has(r.revision)) sums.set(r.revision, {revision:r.revision,gut:0,ausschuss:0,meldungen:0});
    const sum = sums.get(r.revision); sum.gut+=r.gut; sum.ausschuss+=r.ausschuss; sum.meldungen++;
  }
  return {
    auftrag:input.auftrag,
    aktueller_freigegebener_stand:current ? {...current} : null,
    bekannte_rueckmeldungen_je_stand:[...sums.values()].sort((a,b) => a.revision-b.revision),
    identische_wiederholungen:repeats,
    klaerfaelle:held,
    standwechsel_zu_klaeren:!!current && ([...sums.keys()].some(n => n !== current.revision) || !current.umgesetzt),
    reale_restmengen_und_fertigstatus:'nicht_bestimmt',
    vollstaendigkeit:'nicht_bewiesen'
  };
}
module.exports = {pruefeAuftragsstand};
