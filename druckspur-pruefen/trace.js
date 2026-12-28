(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Druckspur = api;
})(typeof globalThis === 'object' ? globalThis : this, function () {
  'use strict';
  const stages = ['scan', 'trigger', 'send'];
  const example = [
    {source:'S1', epoch:'E1', event:'0041', product:'A', stage:'scan'},
    {source:'S1', epoch:'E1', event:'0041', product:'A', stage:'trigger'},
    {source:'S1', epoch:'E1', event:'0041', product:'A', stage:'trigger'},
    {source:'S1', epoch:'E1', event:'0041', product:'A', stage:'send'},
    {source:'S1', epoch:'E1', event:'0041', product:'A', stage:'send'},
    {source:'S1', epoch:'E1', event:'0042', product:'A', stage:'scan'},
    {source:'S1', epoch:'E1', event:'0042', product:'A', stage:'trigger'},
    {source:'S1', epoch:'E1', event:'0042', product:'A', stage:'send'},
    {source:'S1', epoch:'E2', event:'0041', product:'B', stage:'send'}
  ];
  function analyze(records) {
    if (!Array.isArray(records) || records.length > 2000)
      throw new Error('Eine Liste mit höchstens 2.000 Einträgen ist erforderlich.');
    const groups = new Map();
    for (const [i, r] of records.entries()) {
      if (!r || !['source','epoch','event','product'].every(k => typeof r[k] === 'string' && r[k].trim()) || !stages.includes(r.stage))
        throw new Error('Eintrag ' + (i + 1) + ': Kennungen und gültige Stufe fehlen.');
      const key = JSON.stringify([r.source, r.epoch, r.event]);
      if (!groups.has(key)) groups.set(key, {source:r.source, epoch:r.epoch, event:r.event,
        products:new Set(), counts:{scan:0, trigger:0, send:0}});
      const g = groups.get(key);
      g.products.add(r.product);
      g.counts[r.stage]++;
    }
    return [...groups.values()].map(g => {
      const c = g.counts, hints = [];
      if (g.products.size > 1) hints.push('Kennung mit verschiedenen Produkten: Zuordnung prüfen.');
      if (!c.scan) hints.push('Scan im Ausschnitt nicht belegt.');
      if (!c.trigger) hints.push('Trigger im Ausschnitt nicht belegt.');
      if (!c.send) hints.push('Sendeversuch im Ausschnitt nicht belegt.');
      if (c.scan > 1) hints.push('Mehrere Scan-Einträge: Quelle oder Protokollierung prüfen.');
      if (c.trigger > 1) hints.push('Mehrere Trigger-Einträge für dieselbe Kennung.');
      if (c.send > 1) hints.push('Mehrere Sendeversuche für dieselbe Kennung.');
      return {source:g.source, epoch:g.epoch, event:g.event, products:[...g.products],
        counts:c, hints: hints.length ? hints : ['Je ein Eintrag pro Stufe.']};
    });
  }
  return {analyze, example, stages};
});
