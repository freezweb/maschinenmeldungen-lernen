'use strict'
// © 2026 Anesda Nord UG (haftungsbeschränkt). Siehe NOTICE.md im Lernrepository.
// Ausschließlich fiktive, ganzzahlige Stückzahlen. Keine Buchungen.
function auswerten(auftraege, ereignisse) {
  const jobs = new Map(), seen = new Map(), receipts = new Map(), reversed = new Set()
  const id = x => typeof x === 'string' && /^DEMO-[A-Z0-9-]{1,32}$/.test(x)
  const qty = x => Number.isSafeInteger(x) && x > 0 && x <= 1000000
  const check = (v, code) => { if (!v) throw Error(code) }
  check(Array.isArray(auftraege) && auftraege.length <= 100 && Array.isArray(ereignisse) && ereignisse.length <= 1000, 'struktur')
  for (const a of auftraege) {
    check(id(a.id) && id(a.lieferant) && qty(a.soll) && !jobs.has(a.id), 'auftrag')
    jobs.set(a.id, { id: a.id, lieferant: a.lieferant, soll: a.soll, versandt: 0, gut: 0, schlecht: 0 })
  }
  for (const e of ereignisse) {
    check(id(e.id) && jobs.has(e.auftrag), 'kennung')
    const job = jobs.get(e.auftrag)
    check(['versand', 'ruecklauf', 'storno'].includes(e.art), 'art')
    const signature = JSON.stringify([e.art, e.auftrag, e.menge ?? null, e.gut ?? null, e.schlecht ?? null, e.bezug ?? null])
    if (seen.has(e.id)) {
      check(seen.get(e.id) === signature, 'kennung_widerspruch')
      continue
    }
    if (e.art === 'versand') {
      check(qty(e.menge) && e.gut == null && e.schlecht == null && e.bezug == null, 'menge')
      check(job.versandt + e.menge <= job.soll, 'versand_ueber_soll')
      job.versandt += e.menge
    } else if (e.art === 'ruecklauf') {
      check(qty(e.gut) || e.gut === 0, 'gutmenge')
      check(qty(e.schlecht) || e.schlecht === 0, 'ausschussmenge')
      check(e.gut + e.schlecht > 0 && e.menge == null && e.bezug == null, 'menge')
      check(job.gut + job.schlecht + e.gut + e.schlecht <= job.versandt, 'ruecklauf_ueber_versand')
      job.gut += e.gut; job.schlecht += e.schlecht
      receipts.set(e.id, { auftrag: e.auftrag, gut: e.gut, schlecht: e.schlecht })
    } else {
      check(id(e.bezug) && e.menge == null && e.gut == null && e.schlecht == null, 'storno')
      const r = receipts.get(e.bezug)
      check(r && r.auftrag === e.auftrag && !reversed.has(e.bezug), 'storno_bezug')
      job.gut -= r.gut; job.schlecht -= r.schlecht; reversed.add(e.bezug)
    }
    seen.set(e.id, signature)
  }
  return [...jobs.values()].map(j => ({
    ...j, beim_lieferant: j.versandt - j.gut - j.schlecht,
    offen: j.soll - j.gut,
    folgeoperation: j.gut === j.soll && j.schlecht === 0 ? 'rechnerisch_frei' : 'gesperrt'
  }))
}
module.exports = { auswerten }
