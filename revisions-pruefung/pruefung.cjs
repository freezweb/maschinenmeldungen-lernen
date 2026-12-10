'use strict';

// Eigenständiges, erfundenes Lernbeispiel von Anesda Nord. Kein Importwerkzeug.
const FELDER = ['kennzeichnung', 'quelle', 'kennung', 'revision', 'menge'];
const demoKennung = wert => typeof wert === 'string' && /^DEMO-[A-Z0-9-]{1,48}$/.test(wert);
const schluessel = zeile => JSON.stringify([zeile.quelle, zeile.kennung]);

function pruefe(verlauf) {
  if (!Array.isArray(verlauf) || verlauf.length > 500) {
    throw new TypeError('Ein JSON-Array mit höchstens 500 Beispielzeilen ist erforderlich.');
  }
  const gruppen = new Map();
  const fehlerhafteZeilen = [];
  let wiederholungen = 0;
  for (const [index, zeile] of verlauf.entries()) {
    const objekt = zeile !== null && typeof zeile === 'object' && !Array.isArray(zeile);
    const kennungenGueltig = objekt && demoKennung(zeile.quelle) && demoKennung(zeile.kennung);
    const fehler = [];
    if (!objekt) {
      fehler.push('ZEILE_IST_KEIN_OBJEKT');
    } else {
      if (Object.keys(zeile).length !== FELDER.length || FELDER.some(f => !Object.hasOwn(zeile, f))) fehler.push('FELDER_ABWEICHEND');
      if (zeile.kennzeichnung !== 'HYPOTHETISCH') fehler.push('BEISPIELMARKER_FEHLT');
      if (!kennungenGueltig) fehler.push('DEMO_KENNUNGEN_ERFORDERLICH');
      if (!Number.isSafeInteger(zeile.revision) || zeile.revision < 1 || zeile.revision > 10000) fehler.push('REVISION_UNGUELTIG');
      if (!Number.isSafeInteger(zeile.menge) || zeile.menge < 0 || zeile.menge > 1000000) fehler.push('MENGE_UNGUELTIG');
    }
    let gruppe;
    if (kennungenGueltig) {
      const key = schluessel(zeile);
      if (!gruppen.has(key)) gruppen.set(key, { quelle: zeile.quelle, kennung: zeile.kennung, revisionen: new Map(), fehlerhaft: false });
      gruppe = gruppen.get(key);
    }
    if (fehler.length) {
      // Keine ungeprüften Werte oder Zusatzfelder in Fehlermeldungen ausgeben.
      fehlerhafteZeilen.push({ zeile: index + 1, gruende: fehler });
      if (gruppe) gruppe.fehlerhaft = true;
      continue;
    }
    if (!gruppe.revisionen.has(zeile.revision)) gruppe.revisionen.set(zeile.revision, new Set());
    const mengen = gruppe.revisionen.get(zeile.revision);
    if (mengen.has(zeile.menge)) wiederholungen++;
    mengen.add(zeile.menge);
  }

  const vorschlaege = [];
  const klaerfaelle = [];
  const sortiert = [...gruppen.values()].sort((a, b) => {
    const x = schluessel(a), y = schluessel(b);
    return x < y ? -1 : x > y ? 1 : 0;
  });
  for (const gruppe of sortiert) {
    const revisionen = [...gruppe.revisionen.keys()].sort((a, b) => a - b);
    const gruende = [];
    if (gruppe.fehlerhaft) gruende.push('UNGUELTIGE_ZEILE');
    if (revisionen.some(r => gruppe.revisionen.get(r).size > 1)) gruende.push('WIDERSPRUCH_GLEICHE_REVISION');
    if (revisionen.length && revisionen.some((r, i) => r !== i + 1)) gruende.push('REVISIONSLUECKE');
    const identitaet = { quelle: gruppe.quelle, kennung: gruppe.kennung };
    if (gruende.length) {
      klaerfaelle.push({ ...identitaet, gruende });
    } else if (revisionen.length) {
      const revision = revisionen.at(-1);
      vorschlaege.push({ ...identitaet, revision, menge: [...gruppe.revisionen.get(revision)][0] });
    }
  }
  return { modus: 'NUR_VORSCHAU', datensaetze: verlauf.length, identischeWiederholungen: wiederholungen, vorschlaege, klaerfaelle, fehlerhafteZeilen };
}

module.exports = { pruefe };

if (require.main === module) {
  if (process.argv.length === 3 && process.argv[2] === '--help') {
    console.log('Aufruf: node revisions-pruefung/pruefung.cjs revisions-pruefung/demo.json');
    console.log('Nur erfundene Daten. Lokale Vorschau; kein Netzwerk, keine Buchung, keine Speicherung.');
  } else {
    try {
      if (process.argv.length !== 3) throw new Error('Genau eine lokale JSON-Datei angeben.');
      const fs = require('node:fs');
      if (fs.statSync(process.argv[2]).size > 65536) throw new Error('Datei zu groß.');
      const bytes = fs.readFileSync(process.argv[2]);
      if (bytes.length > 65536) throw new Error('Datei zu groß.');
      const verlauf = JSON.parse(bytes.toString('utf8').replace(/^\uFEFF/, ''));
      console.log(JSON.stringify(pruefe(verlauf), null, 2));
    } catch {
      console.error('Eingabe nicht prüfbar. Erwartet: lokale JSON-Datei, höchstens 64 KiB, Array mit höchstens 500 Beispielzeilen.');
      process.exitCode = 2;
    }
  }
}
