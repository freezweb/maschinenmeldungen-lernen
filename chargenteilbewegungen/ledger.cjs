'use strict';
// Offline teaching model. Quantities are integer grams; no external I/O.
function replay(events) {
  if (!Array.isArray(events)) throw new Error('events must be an array');
  const seen = new Map(), balances = new Map(), consumption = new Map(), journal = [];
  const text = x => typeof x === 'string' && x.length > 0 && x.trim() === x;
  const key = x => {
    if (!x || !['material','lot','location','grade'].every(k => text(x[k])))
      throw new Error('invalid stock key');
    return [x.material,x.lot,x.location,x.grade];
  };
  const idKey = k => JSON.stringify(k);
  const balance = k => balances.get(idKey(k)) || 0;
  const next = (k, delta) => {
    const n = balance(k) + delta;
    if (!Number.isSafeInteger(n) || n < 0) throw new Error('invalid balance');
    return [idKey(k),n];
  };
  for (const e of events) {
    if (!e || !text(e.id) || !Number.isSafeInteger(e.grams) || e.grams <= 0)
      throw new Error('invalid event');
    let normalized;
    switch(e.type) {
      case 'receive': normalized = [e.type,key(e.stock),e.grams]; break;
      case 'consume':
        if (!text(e.order)) throw new Error('invalid order');
        normalized = [e.type,key(e.stock),e.grams,e.order]; break;
      case 'return':
        if (!text(e.consumption)) throw new Error('invalid reference');
        normalized = [e.type,e.consumption,e.grams]; break;
      case 'reclassify':
        normalized = [e.type,key(e.from),key(e.to),e.grams];
        if (JSON.stringify(normalized[1].slice(0,3)) !== JSON.stringify(normalized[2].slice(0,3)) ||
            normalized[1][3] === normalized[2][3]) throw new Error('invalid reclassification');
        break;
      default: throw new Error('unknown event type');
    }
    const signature = JSON.stringify(normalized);
    if (seen.has(e.id)) {
      if (seen.get(e.id) !== signature) throw new Error('conflicting event id');
      continue;
    }
    let changes, consumed;
    if (e.type === 'receive') changes = [next(normalized[1],e.grams)];
    if (e.type === 'consume') {
      changes = [next(normalized[1],-e.grams)];
      consumed = {stock:normalized[1],order:e.order,grams:e.grams,returned:0};
    }
    if (e.type === 'return') {
      const c = consumption.get(e.consumption);
      if (!c || e.grams > c.grams - c.returned) throw new Error('invalid return');
      changes = [next(c.stock,e.grams)];
    }
    if (e.type === 'reclassify') changes = [
      next(normalized[1],-e.grams),next(normalized[2],e.grams)
    ];
    // Validate all legs before applying any of them.
    for (const [k,n] of changes) balances.set(k,n);
    if (consumed) consumption.set(e.id,consumed);
    if (e.type === 'return') consumption.get(e.consumption).returned += e.grams;
    seen.set(e.id,signature);
    journal.push({id:e.id,operation:normalized});
  }
  return {
    stock:[...balances].map(([k,grams]) => ({key:JSON.parse(k),grams})),
    consumption:[...consumption].map(([id,c]) => ({id,...c,netGrams:c.grams-c.returned})),
    journal
  };
}
// Export only the reviewed replay result. Text cells are escaped for spreadsheets.
function reportCsv(events) {
  const r = replay(events);
  const rows = [['Art','Beleg','Vorgang / Referenz','Menge (g)']];
  for (const j of r.journal) {
    const [type, ...args] = j.operation;
    const grams = type === 'receive' ? args[1] : type === 'consume' ? args[1] :
      type === 'return' ? args[1] : args[2];
    const reference = type === 'return' ? args[0] : type === 'consume' ? args[2] + ' / ' + args[0].join(' / ') :
      type === 'reclassify' ? args[0].join(' / ') + ' → ' + args[1].join(' / ') : args[0].join(' / ');
    rows.push([type,j.id,reference,grams]);
  }
  for (const s of r.stock) rows.push(['Bestand',s.key[1],s.key.join(' / '),s.grams]);
  for (const c of r.consumption) rows.push(['Nettoverbrauch',c.id,c.order,c.netGrams]);
  const cell = v => {
    let s = String(v);
    if (typeof v === 'string' && /^[\s\u0000-\u001f]*[=+@-]/.test(s)) s = "'" + s;
    return '"' + s.replace(/"/g,'""') + '"';
  };
  return '\ufeff' + rows.map(row => row.map(cell).join(';')).join('\r\n') + '\r\n';
}
module.exports = {replay, reportCsv};
if (require.main === module) {
  const fs = require('node:fs');
  try {
    if (!process.argv[2]) throw new Error('provide a local JSON file');
    console.log(JSON.stringify(replay(JSON.parse(fs.readFileSync(process.argv[2],'utf8'))),null,2));
  } catch (e) { console.error(e.message); process.exitCode = 2; }
}
