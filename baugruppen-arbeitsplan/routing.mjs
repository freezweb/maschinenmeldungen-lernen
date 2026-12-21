// Fictional offline example. No ERP connection or production release.
export function checkRouting(nodes, routings) {
  if (!Array.isArray(nodes) || !Array.isArray(routings)) throw new TypeError('Listen erwartet');
  const ids = new Set();
  return nodes.map(node => {
    const errors = [];
    if (!node.id || ids.has(node.id)) errors.push('Knotenkennung fehlt oder ist doppelt');
    ids.add(node.id);
    const matches = routings.filter(r => r.id === node.routing);
    if (!node.routing) errors.push('Arbeitsplan fehlt');
    else if (matches.length !== 1) errors.push('Arbeitsplan fehlt oder ist mehrdeutig');
    else {
      const r = matches[0];
      if (r.item !== node.item) errors.push('Arbeitsplan gehört zu einem anderen Artikel');
      if (r.revision !== node.revision) errors.push('Revision stimmt nicht überein');
      if (r.status !== 'freigegeben') errors.push('Arbeitsplan ist nicht freigegeben');
      if (!Array.isArray(r.steps) || !r.steps.length || r.steps.some(s => !s.trim())) errors.push('Arbeitsgänge fehlen');
    }
    return { id: node.id, item: node.item, ok: errors.length === 0, errors };
  });
}

export const routings = [
  {id:'AP-A', item:'Gehäuse', revision:'B', status:'freigegeben', steps:['Fräsen','Prüfen']},
  {id:'AP-B', item:'Welle', revision:'A', status:'freigegeben', steps:['Drehen','Messen']},
  {id:'AP-C', item:'Welle', revision:'B', status:'Entwurf', steps:['Drehen','Messen']}
];
export const scenarios = {
  korrekt: [
    {id:'B-01', item:'Gehäuse', revision:'B', routing:'AP-A'},
    {id:'B-02', item:'Welle', revision:'A', routing:'AP-B'}
  ],
  fehlend: [
    {id:'B-01', item:'Gehäuse', revision:'B', routing:'AP-A'},
    {id:'B-02', item:'Welle', revision:'A', routing:''}
  ],
  revision: [
    {id:'B-01', item:'Gehäuse', revision:'B', routing:'AP-A'},
    {id:'B-02', item:'Welle', revision:'A', routing:'AP-C'}
  ]
};
