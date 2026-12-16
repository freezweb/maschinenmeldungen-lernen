// Offline-Lernhilfe. Keine Verbindung zu Maschinen oder Unternehmenssystemen.
const fs = require('node:fs');
function pruefen(felder) {
  if (!Array.isArray(felder) || !felder.length) throw new Error('Feldliste fehlt');
  const ergebnisse = [];
  const ziele = new Set();
  for (const f of felder) {
    const text = x => typeof x === 'string' && x.trim().length > 0;
    const gruende = [];
    if (!text(f.quelle) || !text(f.ziel)) gruende.push('Quelle oder Ziel fehlt');
    if (!['aus_produktion', 'in_produktion'].includes(f.richtung)) gruende.push('Richtung offen');
    if (!text(f.quellEinheit) || !text(f.zielEinheit)) gruende.push('Einheit offen');
    else if (f.quellEinheit !== f.zielEinheit) gruende.push('Umrechnung fachlich klären');
    const schluessel = JSON.stringify([f.richtung, f.ziel]);
    if (text(f.ziel) && ziele.has(schluessel)) gruende.push('Ziel mehrfach belegt');
    if (text(f.ziel)) ziele.add(schluessel);
    if (f.fachlichBestaetigt !== true) gruende.push('Fachliche Zuordnung offen');
    ergebnisse.push({feld: f.quelle ?? null, status: gruende.length ? 'klaeren' : 'dokumentiert', gruende});
  }
  // Auch das erste Feld einer mehrfachen Zielbelegung muss offen bleiben.
  const anzahl = new Map();
  for (const f of felder) {
    const k = JSON.stringify([f.richtung, f.ziel]);
    anzahl.set(k, (anzahl.get(k) || 0) + 1);
  }
  felder.forEach((f, i) => {
    if (f.ziel && anzahl.get(JSON.stringify([f.richtung, f.ziel])) > 1) {
      const e = ergebnisse[i];
      if (!e.gruende.includes('Ziel mehrfach belegt')) e.gruende.push('Ziel mehrfach belegt');
      e.status = 'klaeren';
    }
  });
  return ergebnisse;
}
module.exports = {pruefen};
if (require.main === module) {
  try {
    const ergebnis = pruefen(JSON.parse(fs.readFileSync(process.argv[2], 'utf8')));
    console.log(JSON.stringify(ergebnis, null, 2));
    if (ergebnis.some(e => e.status === 'klaeren')) process.exitCode = 1;
  } catch {
    console.error('Eingabedatei oder Feldliste ungültig');
    process.exitCode = 2;
  }
}
