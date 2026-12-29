(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GutmengenCSV = api;
})(globalThis, function () {
  'use strict';
  const columns = ['eventId','order','version','total','good','scrap','rework'];
  function parse(text) {
    if (typeof text !== 'string' || text.length > 1048576) throw Error('CSV zu groß oder fehlt');
    text = text.replace(/^\uFEFF/, '');
    const rows = []; let row = [], field = '', quoted = false, closed = false;
    function cell() { row.push(field); field = ''; closed = false; }
    function line() { cell(); rows.push(row); row = []; }
    for (let i=0; i<text.length; i++) {
      const c = text[i];
      if (quoted) {
        if (c === '"') {
          if (text[i+1] === '"') { field += '"'; i++; }
          else { quoted = false; closed = true; }
        } else field += c;
      } else if (c === ';') cell();
      else if (c === '\r' || c === '\n') {
        if (c === '\r' && text[i+1] === '\n') i++;
        line();
      } else if (c === '"' && !field && !closed) quoted = true;
      else if (closed || c === '"') throw Error('Ungültige CSV-Anführungszeichen');
      else field += c;
    }
    if (quoted) throw Error('Nicht geschlossenes CSV-Feld');
    if (field || closed || row.length) line();
    if (!rows.length || rows[0].length !== columns.length ||
        !columns.every((c,i) => rows[0][i] === c)) throw Error('CSV-Kopf entspricht nicht dem Muster');
    return rows.slice(1).map((cells,i) => {
      if (cells.length !== columns.length) throw Error('Falsche Spaltenzahl in Zeile ' + (i+2));
      const record = Object.fromEntries(columns.map((c,j) => [c,cells[j]]));
      for (const k of columns.slice(2)) {
        if (!/^(0|[1-9][0-9]*)$/.test(record[k]) || !Number.isSafeInteger(Number(record[k])))
          throw Error('Ungültige ganze Zahl in Zeile ' + (i+2));
        record[k] = Number(record[k]);
      }
      if ([record.eventId,record.order].some(s => !s || s.trim() !== s || /[\r\n\x00]/.test(s)))
        throw Error('Ungültige Kennung in Zeile ' + (i+2));
      return record;
    });
  }
  return {parse};
});
