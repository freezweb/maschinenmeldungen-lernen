"use strict";

// Reine Lernsimulation. Es gibt weder Netzwerkzugriffe noch Buchungen.
function pruefen(eingabe) {
  if (!Array.isArray(eingabe) || eingabe.length > 500) throw new Error("Erwartet: höchstens 500 Versuche.");
  const empfangen = new Map();
  const protokoll = [];
  let summe = 0;
  for (const versuch of eingabe) {
    if (!versuch || typeof versuch !== "object") throw new Error("Ungültiger Versuch.");
    const { maschine, id, auftrag, charge, menge, einheit, antwort } = versuch;
    if (![maschine, id, auftrag, charge].every(x => typeof x === "string" && /^DEMO-[A-Z0-9-]{1,48}$/.test(x)) ||
        !Number.isSafeInteger(menge) || menge < 1 || menge > 1000000 || einheit !== "Stk" ||
        !["ok", "verloren"].includes(antwort)) throw new Error("Ungültige Demodaten.");
    const schluessel = JSON.stringify([maschine, id]);
    const inhalt = JSON.stringify([auftrag, charge, menge, einheit]);
    const vorher = empfangen.get(schluessel);
    let ziel;
    if (vorher === undefined) {
      empfangen.set(schluessel, inhalt);
      summe += menge;
      ziel = "einmal_erfasst";
    } else {
      ziel = vorher === inhalt ? "wiederholung_ohne_addition" : "konflikt_abgewiesen";
    }
    protokoll.push({ maschine, id, ziel, sender: antwort === "verloren" ? "antwort_unbekannt" : ziel });
  }
  return { protokoll, verschiedene_ereignisse: empfangen.size, summe_stueck: summe };
}

module.exports = { pruefen };
if (require.main === module) {
  const fs = require("node:fs");
  try {
    if (process.argv.length !== 3) throw new Error("Aufruf: node pruefung.cjs demo.json");
    const path = process.argv[2];
    if (fs.statSync(path).size > 128 * 1024) throw new Error("Datei zu groß.");
    const input = JSON.parse(fs.readFileSync(path, "utf8"));
    console.log(JSON.stringify(pruefen(input), null, 2));
  } catch (e) {
    console.error(e instanceof SyntaxError ? "Ungültiges JSON." : e.message);
    process.exitCode = 1;
  }
}
