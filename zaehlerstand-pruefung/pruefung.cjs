'use strict';

// Ausschließlich hypothetische Lernregel. Keine Maschinen- oder ERP-Anbindung.
const fields = ['maschine', 'zaehlerperiode', 'folge', 'auftrag', 'stand'];
const id = value => typeof value === 'string' && /^DEMO-[A-Z0-9_-]{1,48}$/.test(value);
const integer = value => Number.isSafeInteger(value) && value >= 0;
const key = row => JSON.stringify([row.maschine, row.zaehlerperiode]);
const signature = row => JSON.stringify(fields.map(f => row[f]));

function pruefen(input) {
  if (!input || input.art !== 'HYPOTHETISCH' ||
      Object.keys(input).sort().join(',') !== 'art,meldungen' ||
      !Array.isArray(input.meldungen) || input.meldungen.length > 500) {
    throw Error('Erwartet werden HYPOTHETISCH und höchstens 500 Meldungen.');
  }
  const groups = new Map(), ergebnis = new Array(input.meldungen.length);
  input.meldungen.forEach((row, index) => {
    if (!row || Object.keys(row).sort().join(',') !== [...fields].sort().join(',') ||
        !id(row.maschine) || !id(row.zaehlerperiode) || !id(row.auftrag) ||
        !integer(row.folge) || !integer(row.stand)) {
      throw Error('Ungültige Lernmeldung an Position ' + (index + 1));
    }
    if (!groups.has(key(row))) groups.set(key(row), new Map());
    const sequence = groups.get(key(row));
    if (!sequence.has(row.folge)) sequence.set(row.folge, []);
    sequence.get(row.folge).push({row, index});
  });
  const mark = (item, status, extra = {}) => {
    ergebnis[item.index] = {position: item.index + 1, status, ...extra};
  };
  for (const sequence of groups.values()) {
    let vorher = null, gesperrt = false;
    for (const [, entries] of [...sequence].sort((a,b) => a[0] - b[0])) {
      const first = entries[0];
      if (new Set(entries.map(e => signature(e.row))).size !== 1) {
        entries.forEach(e => mark(e, 'WIDERSPRUCH'));
        vorher = null;
        gesperrt = true;
        continue;
      }
      const current = first.row;
      let status, extra = {};
      if (gesperrt) status = 'PERIODE_KLAEREN';
      else if (!vorher) status = 'BASIS';
      else if (current.stand < vorher.stand) {
        status = 'ZAHLER_RUECKGANG';
        gesperrt = true;
      } else if (current.folge !== vorher.folge + 1) status = 'FOLGELUECKE';
      else if (current.auftrag !== vorher.auftrag) status = 'AUFTRAGSWECHSEL';
      else {
        status = 'DELTA';
        extra = {auftrag: current.auftrag, stueck: current.stand - vorher.stand};
      }
      mark(first, status, extra);
      entries.slice(1).forEach(e => mark(e, 'WIEDERHOLUNG', {erstePosition: first.index + 1}));
      vorher = current;
    }
  }
  return {art: 'HYPOTHETISCH', hinweis: 'Nur Lernprüfung, keine Buchung oder Maschinensteuerung.', ergebnis};
}
module.exports = {pruefen};
