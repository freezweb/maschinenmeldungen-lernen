(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.ZaehlerAuftrag = factory();
})(globalThis, function () {
  'use strict';
  function time(value) {
    if (typeof value !== 'string') throw new Error('Zeitpunkt fehlt.');
    const n = Date.parse(value);
    if (!Number.isFinite(n) || new Date(n).toISOString() !== value) throw new Error('UTC-Zeitpunkt im ISO-Format erforderlich.');
    return n;
  }
  function check(input) {
    if (!input || !Array.isArray(input.orders) || !Array.isArray(input.readings)) throw new Error('Aufträge und Zählerstände erforderlich.');
    const orders = input.orders.map(o => {
      if (!o || typeof o.id !== 'string' || !o.id.trim()) throw new Error('Auftragskennung fehlt.');
      const start = time(o.from), end = time(o.to);
      if (end <= start) throw new Error('Ungültiger Auftragszeitraum.');
      return {id:o.id, start, end};
    }).sort((a,b) => a.start-b.start);
    for (let i=1;i<orders.length;i++) if (orders[i].start < orders[i-1].end) throw new Error('Auftragszeiträume überschneiden sich.');
    const readings = new Map();
    for (const r of input.readings) {
      if (!r || !Number.isSafeInteger(r.count) || r.count < 0) throw new Error('Ungültiger Zählerstand.');
      const at=time(r.at), values=readings.get(at) || new Set();
      values.add(r.count); readings.set(at, values);
    }
    const points=[...readings].sort((a,b)=>a[0]-b[0]);
    return orders.map(o => {
      const inside=points.filter(([at])=>at>=o.start && at<=o.end);
      let reason=null;
      if (inside.some(([,v])=>v.size!==1)) reason='Widersprüchliche Zählerstände';
      else if (!readings.has(o.start) || !readings.has(o.end)) reason='Grenzzählerstand fehlt';
      else if (inside.some(([,v],i)=>i>0 && [...v][0]<[...inside[i-1][1]][0])) reason='Zähler fällt: Reset oder Überlauf klären';
      return {auftrag:o.id, status:reason ? 'Klärfall' : 'Zuordenbar', grund:reason,
        stueck:reason ? null : [...readings.get(o.end)][0]-[...readings.get(o.start)][0]};
    });
  }
  const at = hour => `2026-12-20T${hour}:00.000Z`;
  const base = {orders:[{id:'DEMO-A',from:at('08:00'),to:at('09:00')},{id:'DEMO-B',from:at('09:00'),to:at('10:00')}],
    readings:[{at:at('08:00'),count:100},{at:at('09:00'),count:112},{at:at('10:00'),count:120}]};
  function example(mode) {
    const data=JSON.parse(JSON.stringify(base));
    if (mode==='missing') data.readings.splice(1,1);
    if (mode==='conflict') data.readings.push({at:at('09:00'),count:113});
    if (mode==='reset') data.readings[2].count=3;
    return data;
  }
  function parseInput(text) {
    if (typeof text!=='string' || text.length>200000) throw new Error('Eingabe fehlt oder ist zu groß.');
    let data;
    try { data=JSON.parse(text); } catch { throw new Error('Ungültiges JSON. Bitte die Schreibweise prüfen.'); }
    if (!data || !Array.isArray(data.orders) || !Array.isArray(data.readings) ||
        !data.orders.length || data.orders.length>1000 || !data.readings.length || data.readings.length>5000)
      throw new Error('Erwartet werden 1–1.000 Aufträge und 1–5.000 Zählerstände.');
    if (new Set(data.orders.map(o=>o && o.id)).size!==data.orders.length)
      throw new Error('Auftragskennungen müssen eindeutig sein.');
    check(data);
    return data;
  }
  return {check, example, parseInput};
});
