// Offline-Lernhilfe: zwei Darstellungen derselben erfassten Meldung vergleichen.
const fs = require('node:fs');

function pruefen(meldungen) {
  if (!Array.isArray(meldungen) || !meldungen.length || meldungen.length > 100)
    throw new Error('Eine Liste mit 1 bis 100 Meldungen wird benötigt.');
  const gruppen = new Map();
  const text = x => typeof x === 'string' && x.trim().length > 0;
  for (const m of meldungen) {
    if (!m || typeof m !== 'object' || Array.isArray(m) || !text(m.erfassung))
      throw new Error('Jede Meldung benötigt eine explizite Erfassungskennung.');
    if (!gruppen.has(m.erfassung)) gruppen.set(m.erfassung, []);
    gruppen.get(m.erfassung).push(m);
  }
  return [...gruppen].map(([erfassung, zeilen]) => {
    const gruende = new Set(), versionen = new Map();
    let wiederholungen = 0;
    for (const m of zeilen) {
      const erlaubt = ['erfassung', 'version', 'maschine', 'zaehler', 'einheit'];
      if (m.version === 2) erlaubt.push('auftrag');
      if (![1, 2].includes(m.version) || !text(m.maschine) ||
          !Number.isSafeInteger(m.zaehler) || m.zaehler < 0 ||
          m.einheit !== 'Stk' || (m.version === 2 && !text(m.auftrag)) ||
          Object.keys(m).some(k => !erlaubt.includes(k))) {
        gruende.add('ungueltige_meldung');
        continue;
      }
      const inhalt = JSON.stringify([m.maschine, m.zaehler, m.einheit, m.auftrag ?? null]);
      if (versionen.has(m.version)) {
        if (versionen.get(m.version).inhalt === inhalt) wiederholungen++;
        else gruende.add('widerspruch_innerhalb_version');
      } else versionen.set(m.version, {inhalt, basis: JSON.stringify([m.maschine, m.zaehler, m.einheit])});
    }
    if (!versionen.has(1) || !versionen.has(2)) gruende.add('vergleichsversion_fehlt');
    else if (versionen.get(1).basis !== versionen.get(2).basis) gruende.add('basis_abweichend');
    return {erfassung, status: gruende.size ? 'klaeren' : 'vergleichbar',
      wiederholungen, gruende: [...gruende]};
  });
}

module.exports = {pruefen};
if (require.main === module) {
  try {
    const result = pruefen(JSON.parse(fs.readFileSync(process.argv[2], 'utf8')));
    console.log(JSON.stringify(result, null, 2));
    if (result.some(r => r.status === 'klaeren')) process.exitCode = 1;
  } catch {
    console.error('Eingabedatei oder Erfassungskennungen ungültig.');
    process.exitCode = 2;
  }
}
