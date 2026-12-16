"use strict";

// Absichtlich kleines Exportformat: Millisekunden und digitaler Pegel.
function csvZuProben(text) {
  if (typeof text !== "string" || Buffer.byteLength(text, "utf8") > 128 * 1024)
    throw new Error("CSV fehlt oder ist größer als 128 KiB.");
  const zeilen = text.replace(/^\uFEFF/, "").split(/\r?\n/);
  if (zeilen.at(-1) === "") zeilen.pop();
  if (zeilen.shift() !== "ms;high" || zeilen.length > 500)
    throw new Error("Erwartet: Kopf ms;high und höchstens 500 Datenzeilen.");
  let vorher = -1;
  return zeilen.map((zeile, index) => {
    const treffer = /^(0|[1-9][0-9]*);([01])$/.exec(zeile);
    if (!treffer) throw new Error(`Ungültiges Format in Zeile ${index + 2}.`);
    const ms = Number(treffer[1]);
    if (!Number.isSafeInteger(ms) || ms <= vorher)
      throw new Error(`Zeit nicht streng steigend in Zeile ${index + 2}.`);
    vorher = ms;
    return { ms, high: treffer[2] === "1" };
  });
}

module.exports = { csvZuProben };
if (require.main === module) {
  try {
    if (process.argv.length !== 3) throw new Error("Aufruf: node raw-io-csv/csv.cjs datei.csv");
    const fs = require("node:fs");
    const datei = process.argv[2];
    if (!fs.statSync(datei).isFile() || fs.statSync(datei).size > 128 * 1024)
      throw new Error("Keine Datei oder größer als 128 KiB.");
    const proben = csvZuProben(fs.readFileSync(datei, "utf8"));
    const { pruefen } = require("../raw-io-impulse/pruefung.cjs");
    console.log(JSON.stringify(pruefen(proben), null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
