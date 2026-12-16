// Copyright: anesda. Lernmodell für ganze Stückzahlen, ohne ERP-Zugriff.
export function planeProben({ bedarf, kapazitaet, proben, kapazitaetEnthaeltProben }) {
  if ([bedarf, kapazitaet, proben].some(x => typeof x !== 'bigint' || x < 0n)) {
    throw new RangeError('Mengen müssen nichtnegative ganze BigInt-Werte sein.');
  }
  if (typeof kapazitaetEnthaeltProben !== 'boolean' || kapazitaet === 0n) {
    throw new RangeError('Positive Kapazität und Kapazitätsregel erforderlich.');
  }
  const nutzkapazitaet = kapazitaet - (kapazitaetEnthaeltProben ? proben : 0n);
  if (nutzkapazitaet <= 0n) throw new RangeError('Keine nutzbare Chargenkapazität.');
  const chargen = (bedarf + nutzkapazitaet - 1n) / nutzkapazitaet;
  const pruefmenge = chargen * proben;
  return { chargen, pruefmenge, brutto: bedarf + pruefmenge };
}
