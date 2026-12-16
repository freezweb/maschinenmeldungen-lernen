"use strict";

// Offline-Lernmodell für abgetastete Signale, kein Maschinenanschluss.
function pruefen(proben, { entprellMs = 20, lueckeMs = 30 } = {}) {
  if (!Number.isSafeInteger(entprellMs) || entprellMs < 1 ||
      !Number.isSafeInteger(lueckeMs) || lueckeMs < 1 ||
      !Array.isArray(proben) || proben.length > 500) throw new Error("Ungültige Eingabe.");
  let letzteZeit = null, kandidat = null, seit = null, bereit = false, impulse = 0;
  const ereignisse = [];
  for (const probe of proben) {
    if (!probe || !Number.isSafeInteger(probe.ms) || probe.ms < 0 ||
        typeof probe.high !== "boolean" || (letzteZeit !== null && probe.ms <= letzteZeit))
      throw new Error("Zeitpunkte müssen nichtnegative, streng steigende Ganzzahlen sein.");
    if (letzteZeit !== null && probe.ms - letzteZeit > lueckeMs) {
      ereignisse.push({ ms: probe.ms, art: "messluecke" });
      kandidat = null; seit = null; bereit = false;
    }
    if (kandidat !== probe.high) {
      kandidat = probe.high;
      seit = probe.ms;
    }
    if (probe.ms - seit >= entprellMs) {
      if (!kandidat) bereit = true;
      else if (bereit) {
        impulse++;
        ereignisse.push({ ms: probe.ms, art: "bestaetigter_hochpegel" });
        bereit = false;
      }
    }
    letzteZeit = probe.ms;
  }
  return { impulse, ereignisse, bereit_fuer_naechsten_impuls: bereit };
}

module.exports = { pruefen };
if (require.main === module) {
  try {
    if (process.argv.length !== 3) throw new Error("Aufruf: node pruefung.cjs demo.json");
    const fs = require("node:fs");
    if (fs.statSync(process.argv[2]).size > 128 * 1024) throw new Error("Datei zu groß.");
    console.log(JSON.stringify(pruefen(JSON.parse(fs.readFileSync(process.argv[2], "utf8"))), null, 2));
  } catch (error) {
    console.error(error instanceof SyntaxError ? "Ungültiges JSON." : error.message);
    process.exitCode = 1;
  }
}
