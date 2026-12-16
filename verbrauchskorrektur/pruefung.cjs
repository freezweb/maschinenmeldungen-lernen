// Offline-Lernhilfe: Korrekturen von Verbrauchsmeldungen, keine ERP-Buchung.
const fs = require('node:fs');
const {check} = require('../fremdfertigung-verbrauch/pruefen.cjs');

function pruefe(input) {
  const original = check(input);
  if (!Array.isArray(input.corrections)) throw Error('Korrekturliste fehlt');
  const roots = new Map(input.events.map(e => [e.id, e]));
  const corrections = new Map(), next = new Map();
  const id = v => typeof v === 'string' && v.length > 0 && v.trim() === v;
  for (const c of input.corrections) {
    if (!c || !id(c.id) || !id(c.replaces) ||
        !(c.qty === null || (Number.isSafeInteger(c.qty) && c.qty >= 0)))
      throw Error('Ungültige Korrektur');
    if (roots.has(c.id)) throw Error('Korrektur-ID ist bereits Ereignis-ID: '+c.id);
    const signature = JSON.stringify([c.replaces,c.qty]);
    if (corrections.has(c.id)) {
      if (corrections.get(c.id).signature !== signature) throw Error('Widersprüchliche Korrektur-ID: '+c.id);
      continue;
    }
    if (next.has(c.replaces)) throw Error('Mehrere Korrekturen für: '+c.replaces);
    corrections.set(c.id,{id:c.id,replaces:c.replaces,qty:c.qty,signature});
    next.set(c.replaces,c.id);
  }
  for (const c of corrections.values()) {
    if (!corrections.has(c.replaces) && roots.get(c.replaces)?.type !== 'consumed')
      throw Error('Kein bekannter Verbrauch als Korrekturziel: '+c.replaces);
  }
  const visited = new Set(), audit = [];
  const effectiveEvents = [...roots.values()].map(e => {
    if (e.type !== 'consumed') return e;
    let current = e.id, qty = e.qty;
    const chain = [];
    while (next.has(current)) {
      const successor = next.get(current);
      if (visited.has(successor)) throw Error('Zyklische Korrektur');
      visited.add(successor);
      const c = corrections.get(successor);
      chain.push({id:c.id,replaces:c.replaces,qty:c.qty});
      current = c.id; qty = c.qty;
    }
    if (chain.length) audit.push({originalId:e.id,originalQty:e.qty,chain,effectiveQty:qty});
    return qty === null ? null : {...e,qty};
  }).filter(Boolean);
  if (visited.size !== corrections.size) throw Error('Zyklische Korrektur ohne Ursprung');
  return {original,effective:check({...input,events:effectiveEvents}),audit};
}

if (require.main === module) {
  try { console.log(JSON.stringify(pruefe(JSON.parse(fs.readFileSync(process.argv[2],'utf8'))),null,2)); }
  catch (e) { console.error(e.message); process.exitCode = 1; }
}
module.exports = {pruefe};
