// Local semicolon-delimited teaching import. No network or ERP access.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.BatchCsv = factory();
})(globalThis, function () {
  function parse(text) {
    if (typeof text !== 'string' || text.length > 262144) throw new Error('size');
    text = text.replace(/^\uFEFF/, '');
    const rows = [];
    let row = [], field = '', quoted = false, closed = false, started = false;
    function endField() {
      row.push(field); field = ''; closed = false; started = false;
      if (row.length > 5) throw new Error('columns');
    }
    function endRow() {
      endField(); rows.push(row); row = [];
      if (rows.length > 2001) throw new Error('rows');
    }
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (quoted) {
        if (ch === '"') {
          if (text[i + 1] === '"') { field += '"'; i++; }
          else { quoted = false; closed = true; }
        } else field += ch;
      } else if (ch === ';') endField();
      else if (ch === '\n' || ch === '\r') {
        if (ch === '\r' && text[i + 1] === '\n') i++;
        endRow();
      } else if (ch === '"') {
        if (started || closed) throw new Error('quote');
        quoted = true; started = true;
      } else {
        if (closed) throw new Error('quote');
        field += ch; started = true;
      }
    }
    if (quoted) throw new Error('quote');
    if (started || closed || field.length || row.length) endRow();
    if (!rows.length || rows.shift().join(';') !== 'kind;id;batch;grams;transferRow')
      throw new Error('header');
    const result = {transfer: [], manufacture: []};
    for (const cells of rows) {
      if (cells.length !== 5) throw new Error('columns');
      const [kind, id, batch, grams, transferRow] = cells;
      if (kind !== 'transfer' && kind !== 'manufacture') throw new Error('kind');
      if (!/^[1-9][0-9]{0,9}$/.test(grams) || Number(grams) > 1000000000)
        throw new Error('grams');
      if (kind === 'transfer' && transferRow !== '') throw new Error('reference');
      const item = {id, batch, grams: Number(grams)};
      if (kind === 'manufacture') item.transferRow = transferRow;
      result[kind].push(item);
      if (result[kind].length > 1000) throw new Error('rows');
    }
    return result;
  }
  return {parse};
});
