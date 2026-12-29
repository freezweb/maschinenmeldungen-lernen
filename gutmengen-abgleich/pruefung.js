(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GutmengenAbgleich = api;
})(globalThis, function () {
  'use strict';
  const id = s => typeof s === 'string' && s.length > 0 && s.trim() === s;
  const qty = n => Number.isSafeInteger(n) && n >= 0;
  const fields = ['order', 'version', 'total', 'good', 'scrap', 'rework'];
  function collect(records) {
    if (!Array.isArray(records)) throw Error('Meldungsliste fehlt');
    const groups = new Map();
    for (const r of records) {
      if (!r || !id(r.eventId) || !id(r.order) || !qty(r.version) || r.version < 1 ||
          !['total','good','scrap','rework'].every(k => qty(r[k])))
        throw Error('Ungültige Kennung, Version oder Menge');
      if (!Number.isSafeInteger(r.good + r.scrap + r.rework) ||
          r.good + r.scrap + r.rework !== r.total)
        throw Error('Mengen ergeben nicht die bearbeitete Gesamtmenge: ' + r.eventId);
      if (!groups.has(r.eventId)) groups.set(r.eventId, {versions: new Map(), duplicates: 0, conflict: false});
      const g = groups.get(r.eventId), prior = g.versions.get(r.version);
      if (prior) {
        if (fields.every(k => prior[k] === r[k])) g.duplicates++;
        else g.conflict = true;
      } else g.versions.set(r.version, r);
    }
    return groups;
  }
  function latest(g) {
    if (!g) return {issue: 'Quelle fehlt'};
    if (g.conflict) return {issue: 'Widerspruch innerhalb derselben Version'};
    const versions = [...g.versions.keys()].sort((a,b) => a-b);
    if (versions.some((v,i) => v !== i+1)) return {issue: 'Versionsfolge unvollständig'};
    const records = versions.map(v => g.versions.get(v));
    if (records.some(r => r.order !== records[0].order)) return {issue: 'Auftrag wechselt innerhalb der Meldung'};
    return {record: records[records.length-1], duplicates: g.duplicates};
  }
  function pruefe(input) {
    if (!input) throw Error('Eingabe fehlt');
    const machine = collect(input.machine), erp = collect(input.erp);
    const ids = [...new Set([...machine.keys(), ...erp.keys()])].sort();
    return ids.map(eventId => {
      const a = latest(machine.get(eventId)), b = latest(erp.get(eventId));
      const issues = [];
      if (a.issue) issues.push('Maschine: ' + a.issue);
      if (b.issue) issues.push('ERP: ' + b.issue);
      if (!issues.length) {
        if (a.record.order !== b.record.order) issues.push('Auftrag verschieden');
        if (a.record.version !== b.record.version) issues.push('Versionsstände verschieden');
        if (['total','good','scrap','rework'].some(k => a.record[k] !== b.record[k]))
          issues.push('Mengen verschieden');
      }
      return {eventId, status: issues.length ? 'Klärung' : 'Übereinstimmend', issues,
        machine: a.record || null, erp: b.record || null,
        duplicateReceipts: {machine: a.duplicates || 0, erp: b.duplicates || 0}};
    });
  }
  return {pruefe};
});
