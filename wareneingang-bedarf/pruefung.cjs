// Eigenständiges Offline-Modell. Alle Mengen sind ganze Gramm.
function pruefen(daten) {
  const fehler = [];
  const fail = text => fehler.push(text);
  const id = v => typeof v === "string" && v.trim() === v && v.length > 0;
  const menge = v => Number.isSafeInteger(v) && v > 0 && v <= 1000000000;
  function liste(name) {
    if (!Array.isArray(daten?.[name]) || daten[name].length > 1000) {
      fail(name + ": Liste mit höchstens 1000 Einträgen erwartet.");
      return [];
    }
    return daten[name];
  }
  const bedarf = new Map(), lieferungen = new Set(), rollen = new Set();
  const bestellt = daten?.bestellt_g;
  if (!menge(bestellt)) fail("bestellt_g muss eine positive ganze Grammzahl sein.");
  for (const b of liste("bedarfe")) {
    if (!id(b?.id) || !menge(b?.menge_g) || bedarf.has(b.id)) {
      fail("Ungültiger oder doppelter Bedarf.");
      continue;
    }
    bedarf.set(b.id, {id: b.id, bedarf_g: b.menge_g, zugeordnet_g: 0});
  }
  const eingang = [];
  let erhalten = 0, mehr = 0, offen = 0;
  for (const l of liste("lieferungen")) {
    if (!id(l?.id) || !id(l?.rolle) || !menge(l?.menge_g) ||
        lieferungen.has(l.id) || rollen.has(l.rolle) || !Array.isArray(l.zuordnungen) ||
        l.zuordnungen.length > 1000) {
      fail("Ungültiger oder doppelter Wareneingang.");
      continue;
    }
    lieferungen.add(l.id);
    rollen.add(l.rolle);
    erhalten += l.menge_g;
    let verteilt = 0;
    const seen = new Set();
    for (const z of l.zuordnungen) {
      if (!id(z?.bedarf) || !menge(z?.menge_g) || !bedarf.has(z.bedarf) || seen.has(z.bedarf)) {
        fail("Ungültige, unbekannte oder doppelte Zuordnung in " + l.id);
        continue;
      }
      seen.add(z.bedarf);
      verteilt += z.menge_g;
      bedarf.get(z.bedarf).zugeordnet_g += z.menge_g;
    }
    const extra = l.mehr_g === undefined ? 0 : l.mehr_g;
    if (!Number.isSafeInteger(extra) || extra < 0 || extra > 1000000000) {
      fail("Ungültige Mehrmenge in " + l.id);
      continue;
    }
    if (verteilt + extra > l.menge_g) fail("Überzuordnung in " + l.id);
    const rest = l.menge_g - verteilt - extra;
    mehr += extra;
    offen += rest;
    eingang.push({id:l.id, rolle:l.rolle, menge_g:l.menge_g, zugeordnet_g:verteilt, mehr_g:extra, offen_g:rest});
  }
  if (erhalten > bestellt) fail("Wareneingang über Bestellmenge: gesondert klären.");
  for (const b of bedarf.values()) {
    if (b.zugeordnet_g > b.bedarf_g) fail("Bedarf überzugeordnet: " + b.id);
    b.offen_g = b.bedarf_g - b.zugeordnet_g;
  }
  if ([...bedarf.values()].reduce((s,b)=>s+b.bedarf_g,0) > bestellt)
    fail("Summe der Bedarfe übersteigt die Bestellung.");
  if (fehler.length) return {gueltig:false, fehler};
  return {gueltig:true, bestellt_g:bestellt, erhalten_g:erhalten,
    noch_ausstehend_g:bestellt-erhalten, mehr_g:mehr, offen_g:offen,
    bedarfe:[...bedarf.values()], lieferungen:eingang};
}
if (typeof module !== "undefined" && module.exports) module.exports = {pruefen};
if (typeof require !== "undefined" && require.main === module) {
  try {
    const fs = require("node:fs");
    const r = pruefen(JSON.parse(fs.readFileSync(process.argv[2] || __dirname + "/demo.json", "utf8")));
    console.log(JSON.stringify(r,null,2));
    if (!r.gueltig) process.exitCode = 2;
  } catch { console.error("JSON-Datei konnte nicht gelesen werden."); process.exitCode = 2; }
}
