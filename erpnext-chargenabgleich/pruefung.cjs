'use strict';
const fs = require('node:fs');

// Quantities are decimal strings in stock units, with at most six decimals.
function qty(value) {
  if (typeof value !== 'string' || !/^\d{1,15}(?:\.\d{1,6})?$/.test(value))
    throw Error('Menge muss eine nichtnegative Dezimalzeichenfolge sein.');
  const [whole, fraction = ''] = value.split('.');
  return BigInt(whole) * 1000000n + BigInt(fraction.padEnd(6, '0'));
}
function format(n) {
  const sign = n < 0n ? '-' : ''; if (n < 0n) n = -n;
  const f = (n % 1000000n).toString().padStart(6, '0').replace(/0+$/, '');
  return sign + (n / 1000000n).toString() + (f ? '.' + f : '');
}
function id(value) {
  if (typeof value !== 'string' || !value.trim() || value !== value.trim())
    throw Error('Kennung fehlt oder enthält Rand-Leerzeichen.');
  return value;
}
function pruefen(data) {
  if (!data || !data.bundles || typeof data.bundles !== 'object' || Array.isArray(data.bundles))
    throw Error('Bundle-Verzeichnis fehlt.');
  if (!data.transfer || !data.manufacture || data.transfer.name === data.manufacture.name)
    throw Error('Zwei unterschiedliche Stock Entries erforderlich.');
  if (data.transfer.work_order && data.manufacture.work_order &&
      data.transfer.work_order !== data.manufacture.work_order)
    throw Error('Die Belege nennen unterschiedliche Fertigungsaufträge.');
  const sums = new Map(), refs = new Set(), rows = new Set();
  function collect(doc, purpose, direction, side) {
    if (!doc || doc.docstatus !== 1 || doc.purpose !== purpose || !Array.isArray(doc.items) || !doc.items.length)
      throw Error('Nur gebuchte Stock Entries des erwarteten Zwecks sind auswertbar.');
    id(doc.name);
    for (const row of doc.items) {
      const rowId = id(row.name), rowKey = JSON.stringify([doc.name, rowId]);
      if (rows.has(rowKey)) throw Error('Doppelte Stock-Entry-Zeile.');
      rows.add(rowKey);
      if (side === 's_warehouse' && !row.s_warehouse && row.t_warehouse) continue;
      const item = id(row.item_code), warehouse = id(row[side]), unit = id(row.stock_uom);
      const total = qty(row.transfer_qty);
      if (!total) throw Error('Nullmenge ist nicht auswertbar.');
      let parts;
      if (row.serial_and_batch_bundle) {
        if (row.batch_no) throw Error('Bundle und Legacy-Charge gleichzeitig angegeben.');
        const bundleId = id(row.serial_and_batch_bundle);
        if (refs.has(bundleId)) throw Error('Bundle mehrfach verwendet.');
        refs.add(bundleId);
        const bundle = data.bundles[bundleId];
        if (!bundle || !Array.isArray(bundle.entries) || !bundle.entries.length)
          throw Error('Bundle oder Batch-Einträge fehlen.');
        if (bundle.item_code && bundle.item_code !== item ||
            bundle.voucher_detail_no && bundle.voucher_detail_no !== rowId ||
            bundle.voucher_no && bundle.voucher_no !== doc.name ||
            bundle.warehouse && bundle.warehouse !== warehouse)
          throw Error('Bundle gehört nicht zur angegebenen Zeile.');
        const expected = direction === 'transferred' ? 'Inward' : 'Outward';
        if (bundle.type_of_transaction && bundle.type_of_transaction !== expected)
          throw Error('Bundle-Richtung stimmt nicht mit der geprüften Lagerseite überein.');
        let sign = 0;
        parts = bundle.entries.map(e => {
          if (typeof e.qty !== 'string') throw Error('Bundle-Menge muss eine Dezimalzeichenfolge sein.');
          const negative = e.qty.startsWith('-'), n = qty(negative ? e.qty.slice(1) : e.qty);
          const current = negative ? -1 : 1;
          if (bundle.type_of_transaction && current !== (expected === 'Inward' ? 1 : -1))
            throw Error('Vorzeichen passt nicht zur Bundle-Richtung.');
          if (!n || sign && sign !== current) throw Error('Uneinheitliche oder leere Bundle-Menge.');
          sign = current;
          return [id(e.batch_no), n];
        });
      } else {
        parts = [[id(row.batch_no), total]];
      }
      if (parts.reduce((sum, [,n]) => sum+n, 0n) !== total)
        throw Error('Bundle-Summe stimmt nicht mit transfer_qty überein.');
      for (const [batch, n] of parts) {
        const key = JSON.stringify([item, warehouse, batch, unit]);
        if (!sums.has(key)) sums.set(key, {item, warehouse, batch, unit, transferred:0n, consumed:0n});
        sums.get(key)[direction] += n;
      }
    }
  }
  collect(data.transfer, 'Material Transfer for Manufacture', 'transferred', 't_warehouse');
  collect(data.manufacture, 'Manufacture', 'consumed', 's_warehouse');
  const lines = [...sums.values()].map(({item,warehouse,batch,unit,transferred,consumed}) => ({
    item,warehouse,batch,unit,transferred:format(transferred),consumed:format(consumed),
    difference:format(transferred-consumed),
    status: !transferred ? 'kein_Transferbeleg' : consumed > transferred ? 'Ueberverbrauch' :
      consumed === transferred ? 'mengengleich' : 'Restmenge'
  }));
  return {transfer:data.transfer.name,manufacture:data.manufacture.name,lines,
    warning:'Mengenvergleich der angegebenen Belege; kein Nachweis einzelner Zeilenherkunft oder realer Buchung.'};
}
module.exports = {pruefen, qty, format};
if (require.main === module) {
  try { console.log(JSON.stringify(pruefen(JSON.parse(fs.readFileSync(process.argv[2] || require.resolve('./demo.json'),'utf8'))),null,2)); }
  catch (e) { console.error(e.message); process.exitCode = 2; }
}
