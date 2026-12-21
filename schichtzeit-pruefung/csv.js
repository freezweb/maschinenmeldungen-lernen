(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.SchichtzeitCSV = api;
})(globalThis, function () {
  'use strict';
  const fields = ['event_id', 'machine', 'order', 'lot', 'local_time', 'offset'];
  function parse(text) {
    if (typeof text !== 'string' || text.length > 1000000) throw new Error('Datei zu groß');
    text = text.replace(/^\uFEFF/, '');
    const rows = [];
    let row = [], cell = '', quoted = false, closed = false, started = false;
    function finishCell() { row.push(cell); cell = ''; closed = false; started = false; }
    function finishRow() {
      finishCell();
      if (row.some(v => v !== '')) rows.push(row);
      row = [];
      if (rows.length > 1001) throw new Error('Maximal 1000 Datenzeilen');
    }
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (quoted) {
        if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
        else if (c === '"') { quoted = false; closed = true; }
        else cell += c;
      } else if (c === ';') finishCell();
      else if (c === '\r' || c === '\n') {
        if (c === '\r' && text[i + 1] === '\n') i++;
        finishRow();
      } else if (closed) throw new Error('Zeichen nach Anführungszeichen');
      else if (c === '"') {
        if (started) throw new Error('Unerwartetes Anführungszeichen');
        quoted = true; started = true;
      } else { cell += c; started = true; }
    }
    if (quoted) throw new Error('Anführungszeichen nicht geschlossen');
    if (started || closed || row.length) finishRow();
    const header = rows.shift();
    if (!header || !header.includes('local_time') || new Set(header).size !== header.length ||
        header.some(h => !fields.includes(h))) throw new Error('Ungültige CSV-Spalten');
    if (!rows.length) throw new Error('Keine Datenzeilen');
    return rows.map(values => {
      if (values.length !== header.length) throw new Error('Abweichende Spaltenzahl');
      return Object.fromEntries(header.map((h, i) => [h, values[i]]));
    });
  }
  return { parse };
});
