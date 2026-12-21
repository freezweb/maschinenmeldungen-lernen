/* Local teaching example. No network or machine connections. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Auftragszeitfenster = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  function instant(s) {
    if (typeof s !== 'string' || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(s)) return null;
    const n = Date.parse(s);
    return Number.isFinite(n) && new Date(n).toISOString() === s.slice(0,-1)+'.000Z' ? n : null;
  }
  const id = s => typeof s === 'string' && /^DEMO-[A-Z0-9-]{1,48}$/.test(s);
  function check(input) {
    if (!input || !Array.isArray(input.windows) || !Array.isArray(input.events) ||
        input.windows.length > 200 || input.events.length > 500) throw new Error('Ungültige Eingabe oder Mengengrenze');
    const windows = input.windows.map(w => {
      if (!w || !id(w.machine) || !id(w.order) || instant(w.from) === null || instant(w.until) === null || instant(w.from) >= instant(w.until)) throw new Error('Ungültiges Auftragszeitfenster');
      return {...w, start:instant(w.from), end:instant(w.until)};
    });
    const groups = new Map();
    input.events.forEach(e => {
      if (!e || !id(e.source) || !id(e.event) || !id(e.machine) || instant(e.occurred) === null || instant(e.received) === null || !Number.isSafeInteger(e.quantity) || e.quantity <= 0) throw new Error('Ungültige Meldung');
      const key = JSON.stringify([e.source,e.event]);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(e);
    });
    return [...groups.values()].map(group => {
      const e = group[0];
      const signature = x => JSON.stringify([x.machine,x.occurred,x.quantity]);
      const base = {source:e.source,event:e.event, occurrences:group.length};
      if (group.some(x => signature(x) !== signature(e))) return {...base,status:'conflict',candidates:[]};
      if (group.some(x => instant(x.received) < instant(x.occurred))) return {...base,status:'clock_review',candidates:[]};
      const t = instant(e.occurred);
      const candidates = [...new Set(windows.filter(w => w.machine === e.machine && w.start <= t && t < w.end).map(w => w.order))].sort();
      return {...base,status:candidates.length === 0 ? 'missing' : candidates.length > 1 ? 'ambiguous' : 'candidate_only',candidates};
    });
  }
  const demo = {
    windows:[
      {machine:'DEMO-M1',order:'DEMO-A',from:'2026-01-05T08:00:00Z',until:'2026-01-05T09:00:00Z'},
      {machine:'DEMO-M1',order:'DEMO-B',from:'2026-01-05T09:00:00Z',until:'2026-01-05T10:00:00Z'},
      {machine:'DEMO-M2',order:'DEMO-C',from:'2026-01-05T08:00:00Z',until:'2026-01-05T10:00:00Z'},
      {machine:'DEMO-M2',order:'DEMO-D',from:'2026-01-05T08:30:00Z',until:'2026-01-05T09:30:00Z'}],
    events:[
      {source:'DEMO-ADAPTER',event:'DEMO-E1',machine:'DEMO-M1',occurred:'2026-01-05T08:59:00Z',received:'2026-01-05T09:03:00Z',quantity:2},
      {source:'DEMO-ADAPTER',event:'DEMO-E1',machine:'DEMO-M1',occurred:'2026-01-05T08:59:00Z',received:'2026-01-05T09:04:00Z',quantity:2},
      {source:'DEMO-ADAPTER',event:'DEMO-E2',machine:'DEMO-M1',occurred:'2026-01-05T09:00:00Z',received:'2026-01-05T09:01:00Z',quantity:1},
      {source:'DEMO-ADAPTER',event:'DEMO-E3',machine:'DEMO-M2',occurred:'2026-01-05T09:00:00Z',received:'2026-01-05T09:01:00Z',quantity:3},
      {source:'DEMO-ADAPTER',event:'DEMO-E4',machine:'DEMO-M1',occurred:'2026-01-05T10:00:00Z',received:'2026-01-05T10:01:00Z',quantity:1}]
  };
  return {check,demo};
});
