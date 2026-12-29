(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Arbeitsgaenge = api;
})(globalThis, function () {
  'use strict';
  function pruefe(input) {
    const menge = n => Number.isSafeInteger(n) && n >= 0;
    if (!input || input.einheit !== 'Stück' || typeof input.auftrag !== 'string' ||
        !input.auftrag.trim() || !Array.isArray(input.schritte) || !input.schritte.length ||
        !menge(input.start)) throw new Error('Auftrag, Einheit, Startmenge und Arbeitsgänge prüfen.');
    const ids = new Set();
    let verfuegbar = input.start, zwischen = 0, ausschuss = 0, fertig = 0;
    const schritte = [];
    for (const [index, s] of input.schritte.entries()) {
      if (!s || typeof s.id !== 'string' || !s.id.trim() || ids.has(s.id) ||
          ![s.eingang, s.gut, s.ausschuss, s.offen].every(menge))
        throw new Error('Eindeutige Arbeitsgänge und nichtnegative Stückzahlen erforderlich.');
      ids.add(s.id);
      if (s.eingang > verfuegbar || s.gut + s.ausschuss + s.offen !== s.eingang)
        throw new Error('Mengenbilanz im Arbeitsgang ' + s.id + ' ist nicht geschlossen.');
      zwischen += verfuegbar - s.eingang + s.offen;
      ausschuss += s.ausschuss;
      verfuegbar = s.gut;
      if (index === input.schritte.length - 1) fertig = s.gut;
      schritte.push({id:s.id, eingang:s.eingang, gut:s.gut, ausschuss:s.ausschuss, offen:s.offen});
    }
    if (fertig + ausschuss + zwischen !== input.start) throw new Error('Gesamtbilanz ist nicht geschlossen.');
    return {auftrag:input.auftrag, einheit:input.einheit, start:input.start,
      fertigGemeldet:fertig, ausschuss, zwischen, schritte};
  }
  return {pruefe};
});
