(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GutmengenBericht = api;
})(globalThis, function () {
  'use strict';
  const columns = ['Meldung', 'Status', 'Klärungsgrund', 'Maschinenauftrag', 'Maschinenversion',
    'Maschine gesamt', 'Maschine gut', 'Maschine Ausschuss', 'Maschine Nacharbeit',
    'ERP-Auftrag', 'ERP-Version', 'ERP gesamt', 'ERP gut', 'ERP Ausschuss', 'ERP Nacharbeit'];
  function values(row) {
    const side = r => r ? [r.order, r.version, r.total, r.good, r.scrap, r.rework] : ['', '', '', '', '', ''];
    return [row.eventId, row.status, row.issues.join(' | '), ...side(row.machine), ...side(row.erp)];
  }
  function cell(value) {
    let s = String(value ?? '');
    // Tabellenprogramme können Text als Formel interpretieren.
    if (typeof value !== 'number' && (/^[\s\u0000-\u001f]*[=+@-]/.test(s) || /^[\t\r\n]/.test(s))) s = "'" + s;
    return '"' + s.replace(/"/g, '""') + '"';
  }
  function csv(rows) {
    if (!Array.isArray(rows)) throw Error('Ergebnisliste fehlt');
    return '\ufeff' + [columns, ...rows.map(values)].map(row => row.map(cell).join(';')).join('\r\n') + '\r\n';
  }
  function summary(rows) {
    const open = rows.filter(r => r.status === 'Klärung').length;
    return {total: rows.length, open, matching: rows.length - open};
  }
  return {values, csv, summary, columns};
});
