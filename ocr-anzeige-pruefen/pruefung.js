(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.OcrPruefung = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const columns = ['zeit_ms', 'maschine', 'auftrag', 'anzeige', 'konfidenz'];

  function parseCsv(text) {
    text = String(text).replace(/^\uFEFF/, '');
    const rows = [];
    let row = [], field = '', quoted = false, closed = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (quoted) {
        if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
        else if (c === '"') { quoted = false; closed = true; }
        else field += c;
      } else if (c === '"' && field === '' && !closed) quoted = true;
      else if (c === ';') { row.push(field); field = ''; closed = false; }
      else if (c === '\n' || c === '\r') {
        if (c === '\r' && text[i + 1] === '\n') i++;
        row.push(field); rows.push(row); row = []; field = ''; closed = false;
      } else {
        if (closed || c === '"') throw new Error('Ungültige CSV-Anführungszeichen.');
        field += c;
      }
    }
    if (quoted) throw new Error('Nicht geschlossenes CSV-Feld.');
    if (field !== '' || row.length || closed) { row.push(field); rows.push(row); }
    if (!rows.length || rows[0].map(x => x.trim()).join(';') !== columns.join(';'))
      throw new Error('Erwartete Kopfzeile: ' + columns.join(';'));
    return rows.slice(1).filter(r => r.some(x => x.trim() !== '')).map(r => {
      if (r.length !== columns.length) throw new Error('Eine Zeile hat nicht fünf Felder.');
      return Object.fromEntries(columns.map((k, i) => [k, r[i].trim()]));
    });
  }

  function evaluate(rows, options) {
    const { stableFrames = 3, minConfidence = 80, maxGapMs = 1500 } = options || {};
    if (!Number.isSafeInteger(stableFrames) || stableFrames < 2 ||
        !Number.isFinite(minConfidence) || minConfidence < 0 || minConfidence > 100 ||
        !Number.isSafeInteger(maxGapMs) || maxGapMs < 1) throw new Error('Ungültige Prüfgrenzen.');
    const machines = new Map();
    return rows.map((r, index) => {
      const machine = r.maschine, order = r.auftrag, value = r.anzeige;
      const time = /^\d+$/.test(r.zeit_ms) ? Number(r.zeit_ms) : NaN;
      const confidence = /^\d+(?:[.,]\d+)?$/.test(r.konfidenz)
        ? Number(r.konfidenz.replace(',', '.')) : NaN;
      const result = (status, reason, count = 0) => ({ row: index + 2, machine, order, value, status, reason, count });
      if (!machine || !order || !Number.isSafeInteger(time) || !Number.isFinite(confidence) || confidence > 100) {
        if (machine && machines.has(machine)) machines.get(machine).candidate = null;
        return result('Prüfen', 'Zeit, Maschine, Auftrag oder Konfidenz ungültig');
      }
      let s = machines.get(machine);
      if (!s) { s = { time: -1, order: null, candidate: null, last: null }; machines.set(machine, s); }
      if (time <= s.time) { s.candidate = null; return result('Prüfen', 'Zeit nicht streng aufsteigend'); }
      const gap = time - s.time;
      s.time = time;
      if (order !== s.order) { s.order = order; s.candidate = null; s.last = null; }
      if (!/^\d{1,8}$/.test(value) || confidence < minConfidence) {
        s.candidate = null;
        return result('Prüfen', !/^\d{1,8}$/.test(value) ? 'Keine gültige Ziffernfolge' : 'Konfidenz unter Grenze');
      }
      if (!s.candidate || s.candidate.value !== value || gap > maxGapMs)
        s.candidate = { value, count: 1 };
      else s.candidate.count++;
      const count = s.candidate.count;
      if (count < stableFrames) return result('Warten', 'Weitere passende Bilder erforderlich', count);
      if (s.last === value) return result('Doppelt', 'Derselbe Stand wurde bereits ausgegeben', count);
      s.last = value;
      return result('Stabil', 'Kandidat zur fachlichen Zuordnung', count);
    });
  }
  return { parseCsv, evaluate };
});
