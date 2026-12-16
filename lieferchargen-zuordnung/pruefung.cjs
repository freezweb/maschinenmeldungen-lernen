#!/usr/bin/env node
'use strict';

const fs = require('node:fs');

// Integer grams only. This example never writes inventory or contacts a system.
function pruefen(daten) {
  if (!daten || !Array.isArray(daten.chargen) || !Array.isArray(daten.lieferungen)) {
    throw new Error('chargen und lieferungen muessen Listen sein');
  }
  const chargen = new Map();
  const id = (v, feld) => {
    if (typeof v !== 'string' || !v.trim() || v !== v.trim()) throw new Error(`${feld}: ungueltige Kennung`);
    return v;
  };
  const menge = (v, feld) => {
    if (!Number.isSafeInteger(v) || v < 0) throw new Error(`${feld}: ganze nichtnegative Grammzahl erforderlich`);
    return v;
  };
  const add = (a, b) => {
    const n = a + b;
    if (!Number.isSafeInteger(n)) throw new Error('Menge ausserhalb des sicheren Zahlenbereichs');
    return n;
  };
  for (const c of daten.chargen) {
    const k = id(c?.id, 'Charge');
    if (chargen.has(k)) throw new Error(`Doppelte Charge: ${k}`);
    chargen.set(k, { vorhanden_g: menge(c.menge_g, k), zugeordnet_g: 0 });
  }
  const lieferungen = new Map();
  for (const l of daten.lieferungen) {
    const k = id(l?.id, 'Lieferung');
    if (lieferungen.has(k)) throw new Error(`Doppelte Lieferung: ${k}`);
    const gesamt = menge(l.menge_g, k);
    if (!Array.isArray(l.zuordnungen)) throw new Error(`${k}: Zuordnungsliste fehlt`);
    const gesehen = new Set();
    let bekannt = 0;
    let offen = false;
    for (const z of l.zuordnungen) {
      const charge = id(z?.charge, 'Zuordnung');
      if (!chargen.has(charge)) throw new Error(`Unbekannte Charge: ${charge}`);
      if (gesehen.has(charge)) throw new Error(`Doppelte Zuordnung: ${k}/${charge}`);
      gesehen.add(charge);
      if (z.menge_g == null) { offen = true; continue; }
      const n = menge(z.menge_g, `${k}/${charge}`);
      bekannt = add(bekannt, n);
      const c = chargen.get(charge);
      c.zugeordnet_g = add(c.zugeordnet_g, n);
    }
    if (bekannt > gesamt) throw new Error(`${k}: zugeordnete Menge ueber Liefermenge`);
    lieferungen.set(k, { liefermenge_g: gesamt, bekannt_zugeordnet_g: bekannt,
      nicht_zugeordnet_g: gesamt - bekannt, status: offen || bekannt < gesamt ? 'offen' : 'rechnerisch_zugeordnet' });
  }
  for (const [k, c] of chargen) {
    if (c.zugeordnet_g > c.vorhanden_g) throw new Error(`${k}: Zuordnung ueber angegebener Chargenmenge`);
    c.rechnerisch_nicht_zugeordnet_g = c.vorhanden_g - c.zugeordnet_g;
  }
  return { einheit: 'g', lieferungen: Object.fromEntries(lieferungen), chargen: Object.fromEntries(chargen),
    vollstaendigkeit: 'nicht_bewiesen', buchung: false };
}

module.exports = { pruefen };
if (require.main === module) {
  try {
    if (process.argv.length !== 3) throw new Error('Aufruf: node pruefung.cjs datei.json');
    console.log(JSON.stringify(pruefen(JSON.parse(fs.readFileSync(process.argv[2], 'utf8'))), null, 2));
  } catch (e) {
    console.error(e.message);
    process.exitCode = 2;
  }
}
