'use strict';

// Lernmodell: wraps ist die separat belegte Zahl der Überläufe seit der Vorprobe.
function pruefen({modulus, samples}) {
  if (!Number.isSafeInteger(modulus) || modulus < 2 || !Array.isArray(samples) || samples.length > 500) {
    throw Error('Ungültiger Modulus oder mehr als 500 Proben.');
  }
  let previous;
  return samples.map((s, i) => {
    if (!s || !Number.isSafeInteger(s.ms) || s.ms < 0 ||
        !Number.isSafeInteger(s.stand) || s.stand < 0 || s.stand >= modulus ||
        typeof s.periode !== 'string' || !/^DEMO-[A-Z0-9_-]{1,32}$/.test(s.periode) ||
        !(s.ueberlaeufe === null || (Number.isSafeInteger(s.ueberlaeufe) && s.ueberlaeufe >= 0)) ||
        (previous && s.ms <= previous.ms)) throw Error('Ungültige Probe ' + (i + 1));
    let status = 'BASIS', delta;
    if (previous) {
      if (s.periode !== previous.periode) status = 'NEUE_PERIODE';
      else if (s.ueberlaeufe === null) status = 'UEBERLAUF_UNBEKANNT';
      else {
        // BigInt verhindert Rundung bei großen Zählerbreiten und Überlaufzahlen.
        const d = BigInt(s.stand) - BigInt(previous.stand) + BigInt(modulus) * BigInt(s.ueberlaeufe);
        if (d < 0n) status = 'WIDERSPRUCH';
        else if (d > BigInt(Number.MAX_SAFE_INTEGER)) status = 'ZAHLBEREICH_UEBERSCHRITTEN';
        else { status = 'DIFFERENZ'; delta = Number(d); }
      }
    }
    previous = s;
    return {ms:s.ms, status, ...(delta === undefined ? {} : {delta})};
  });
}
module.exports = {pruefen};
