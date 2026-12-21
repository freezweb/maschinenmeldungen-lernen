(function(){const module={exports:{}};
'use strict';
function evaluate(events) {
  const stock = { 'LOT-A': 10000, 'LOT-B': 6000 }, seen = new Map(), rows = [];
  if (!Array.isArray(events)) throw Error('events');
  for (const e of events) {
    if (!e || !/^EV-[1-9][0-9]*$/.test(e.id) || e.order !== 'WO-1' ||
        !Object.hasOwn(stock, e.lot) || !Number.isSafeInteger(e.grams) || e.grams <= 0 ||
        !['completed','closed'].includes(e.status)) { rows.push({result:'invalid'}); continue; }
    const signature = JSON.stringify([e.order,e.lot,e.grams,e.status]);
    if (seen.has(e.id)) {
      rows.push({id:e.id,result:seen.get(e.id) === signature ? 'duplicate' : 'conflict'}); continue;
    }
    if (e.status === 'closed') { rows.push({id:e.id,result:'closed'}); continue; }
    if (e.grams > stock[e.lot]) { rows.push({id:e.id,result:'stock'}); continue; }
    stock[e.lot] -= e.grams;
    seen.set(e.id, signature);
    rows.push({id:e.id,lot:e.lot,grams:e.grams,result:'accepted'});
  }
  return {stock,rows};
}
module.exports = {evaluate};

globalThis.FertigungsNachtrag=module.exports;})();
