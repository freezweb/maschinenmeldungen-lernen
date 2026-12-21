'use strict'
const auftraege = [
  { id: 'DEMO-A', lieferant: 'DEMO-L', soll: 10 },
  { id: 'DEMO-B', lieferant: 'DEMO-L', soll: 8 }
]
const versand = [
  { id: 'DEMO-V1', art: 'versand', auftrag: 'DEMO-A', menge: 10 },
  { id: 'DEMO-V2', art: 'versand', auftrag: 'DEMO-B', menge: 8 }
]
const r1 = { id: 'DEMO-R1', art: 'ruecklauf', auftrag: 'DEMO-A', gut: 6, schlecht: 0 }
const r2 = { id: 'DEMO-R2', art: 'ruecklauf', auftrag: 'DEMO-A', gut: 4, schlecht: 0 }
const szenarien = [
  { titel: 'Versand an den Dienstleister', ereignisse: versand },
  { titel: 'Teillieferung für A', ereignisse: [...versand, r1] },
  { titel: 'A vollständig zurück', ereignisse: [...versand, r1, r2] },
  { titel: 'Wiederholung derselben Meldung', ereignisse: [...versand, r1, r2, r2] },
  { titel: 'Rücknahme des zweiten Rücklaufs', ereignisse: [...versand, r1, r2,
    { id: 'DEMO-S1', art: 'storno', auftrag: 'DEMO-A', bezug: 'DEMO-R2' }] },
  { titel: 'Ausschuss bei A', ereignisse: [...versand, r1,
    { id: 'DEMO-R3', art: 'ruecklauf', auftrag: 'DEMO-A', gut: 3, schlecht: 1 }] }
]
module.exports = { auftraege, versand, r1, r2, szenarien }
