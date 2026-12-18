const fs = require('node:fs');

// Beobachtungen eines fiktiven Datenwegs, keine Verbindung zu einer Anlage.
function pruefen(ereignisse) {
  if (!Array.isArray(ereignisse)) throw new TypeError('Liste erwartet');
  let status = 'unbekannt';
  let zeit = -Infinity;
  let letzterErfolg = null;
  let offeneLuecke = null;
  const luecken = [];
  for (const e of ereignisse) {
    const t = Date.parse(e.zeit);
    if (!Number.isFinite(t) || new Date(t).toISOString() !== e.zeit || t <= zeit)
      throw new Error('Zeitpunkte müssen eindeutige aufsteigende UTC-ISO-Werte sein');
    if (!['leseerfolg', 'lesefehler'].includes(e.art)) throw new Error('Unbekannte Beobachtung');
    zeit = t;
    if (e.art === 'lesefehler') {
      if (offeneLuecke === null) {
        offeneLuecke = { letzterLeserfolg: status === 'lesbar' ? letzterErfolg : null,
          ersterFehler: e.zeit, naechsterLeserfolg: null };
        luecken.push(offeneLuecke);
      }
      status = 'lesefehler';
    } else {
      if (offeneLuecke) { offeneLuecke.naechsterLeserfolg = e.zeit; offeneLuecke = null; }
      status = 'lesbar';
      letzterErfolg = e.zeit;
    }
  }
  return { status, luecken, produktionsmengen: 'nicht_geprueft' };
}

module.exports = { pruefen };
if (require.main === module) {
  const datei = process.argv[2];
  if (!datei) { console.error('Aufruf: node pruefung.cjs demo.json'); process.exitCode = 1; }
  else {
    try { console.log(JSON.stringify(pruefen(JSON.parse(fs.readFileSync(datei, 'utf8'))), null, 2)); }
    catch (e) { console.error(e.message); process.exitCode = 1; }
  }
}
