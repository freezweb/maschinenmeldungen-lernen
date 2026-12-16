// Offline-Lernhilfe von Anesda Nord. Alle Mengen sind ganze Gramm.
// Keine Verbindung zu ERP, Lager oder Maschinen.
const fs = require('node:fs');
const assert = require('node:assert/strict');

function check(input) {
  const orders = new Map(), pools = new Map(), seen = new Map();
  const key = (...parts) => JSON.stringify(parts);
  const validId = x => typeof x === 'string' && x.length > 0 && x.trim() === x;
  const amount = x => {
    if (!Number.isSafeInteger(x) || x < 0) throw Error('Ungültige Grammmenge');
    return x;
  };
  const add = (a, b) => {
    const n = a + b;
    if (!Number.isSafeInteger(n)) throw Error('Menge außerhalb des Zahlenbereichs');
    return n;
  };
  for (const o of input.orders) {
    if (!validId(o.order) || !validId(o.material) || o.unit !== 'g') throw Error('Ungültiger Auftrag');
    const k = key(o.order, o.material);
    if (orders.has(k)) throw Error('Doppelter Auftrag');
    orders.set(k, {order:o.order, material:o.material, planned:amount(o.planned), actual:null});
  }
  for (const e of input.events) {
    if (![e.id,e.material,e.lot].every(validId) || e.unit !== 'g' ||
        !['sent','returned_unused','consumed'].includes(e.type)) throw Error('Ungültiges Ereignis');
    amount(e.qty);
    if (e.type === 'consumed' ? !validId(e.order) : e.order != null) throw Error('Ungültiger Auftragsbezug');
    // Nur die fachlichen Felder bilden die Identität einer Wiederholung.
    const signature = key(e.type,e.material,e.lot,e.order ?? null,e.unit,e.qty);
    if (seen.has(e.id)) {
      if (seen.get(e.id) !== signature) throw Error('Widersprüchliche Ereignis-ID: '+e.id);
      continue;
    }
    seen.set(e.id, signature);
    const pk = key(e.material,e.lot);
    if (!pools.has(pk)) pools.set(pk,{material:e.material,lot:e.lot,sent:0,returned:0,consumed:0});
    const pool = pools.get(pk);
    if (e.type === 'sent') pool.sent = add(pool.sent,e.qty);
    if (e.type === 'returned_unused') pool.returned = add(pool.returned,e.qty);
    if (e.type === 'consumed') {
      const order = orders.get(key(e.order,e.material));
      if (!order) throw Error('Unbekannter Auftrag oder Werkstoff: '+e.id);
      order.actual = add(order.actual ?? 0,e.qty);
      pool.consumed = add(pool.consumed,e.qty);
    }
  }
  return {
    orders:[...orders.values()].map(o=>({...o, deviation:o.actual===null?null:o.actual-o.planned})),
    pools:[...pools.values()].map(p=>{
      const remaining=add(add(p.sent,-p.returned),-p.consumed);
      return {...p,remaining,needsReview:remaining<0};
    }),
    uniqueEvents:seen.size
  };
}

if (require.main === module) {
  if (process.argv[2] === '--test') {
    const sample={orders:[{order:'A',material:'M',unit:'g',planned:100},
      {order:'B',material:'M',unit:'g',planned:20},{order:'C',material:'M',unit:'g',planned:0}],
      events:[{id:'s',type:'sent',material:'M',lot:'L',unit:'g',qty:200},
      {id:'c',type:'consumed',order:'A',material:'M',lot:'L',unit:'g',qty:90},
      {id:'z',type:'consumed',order:'C',material:'M',lot:'L',unit:'g',qty:0},
      {id:'r',type:'returned_unused',material:'M',lot:'L',unit:'g',qty:10}]};
    let r=check(sample);
    assert.equal(r.orders[0].deviation,-10);
    assert.equal(r.orders[1].actual,null);
    assert.equal(r.orders[2].actual,0);
    assert.equal(r.pools[0].remaining,100);
    assert.deepEqual(check({...sample,events:[...sample.events,sample.events[1]]}),r);
    assert.throws(()=>check({...sample,events:[...sample.events,{...sample.events[1],qty:91}]}));
    assert.throws(()=>check({...sample,events:[{...sample.events[0],unit:'kg'}]}));
    assert.equal(check({...sample,events:[sample.events[1]]}).pools[0].needsReview,true);
    console.log('8 Prüfungen bestanden');
  } else {
    try { console.log(JSON.stringify(check(JSON.parse(fs.readFileSync(process.argv[2],'utf8'))),null,2)); }
    catch(e) { console.error(e.message); process.exitCode=1; }
  }
}
module.exports={check};
