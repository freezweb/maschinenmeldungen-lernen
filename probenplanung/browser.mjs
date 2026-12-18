import { planeProben } from './planung.mjs';

export function ganzeMenge(text) {
  const wert = text.trim();
  if (!/^\d{1,30}$/.test(wert)) throw new RangeError('Bitte ganze, nichtnegative Mengen mit höchstens 30 Ziffern eingeben.');
  return BigInt(wert);
}

export function browserPlan(werte) {
  return planeProben({
    bedarf: ganzeMenge(werte.bedarf),
    kapazitaet: ganzeMenge(werte.kapazitaet),
    proben: ganzeMenge(werte.proben),
    kapazitaetEnthaeltProben: werte.inklusive
  });
}

if (typeof document !== 'undefined') {
  const form = document.querySelector('#planung');
  const ausgabe = document.querySelector('#ergebnis');
  const fehler = document.querySelector('#fehler');
  form.querySelector('fieldset').disabled = false;
  const format = new Intl.NumberFormat('de-DE');
  function rechnen() {
    try {
      const ergebnis = browserPlan({
        bedarf: form.elements.bedarf.value,
        kapazitaet: form.elements.kapazitaet.value,
        proben: form.elements.proben.value,
        inklusive: form.elements.regel.value === 'inklusive'
      });
      const chargenwort = ergebnis.chargen === 1n ? 'Charge' : 'Chargen';
      const probenwort = ergebnis.pruefmenge === 1n ? 'Prüfstück' : 'Prüfstücke';
      ausgabe.textContent = `${format.format(ergebnis.chargen)} ${chargenwort}, ${format.format(ergebnis.pruefmenge)} ${probenwort}, ${format.format(ergebnis.brutto)} Stück brutto.`;
      fehler.textContent = '';
    } catch (e) {
      ausgabe.textContent = '';
      fehler.textContent = e instanceof RangeError ? e.message : 'Berechnung nicht möglich.';
    }
  }
  form.addEventListener('submit', event => { event.preventDefault(); rechnen(); });
  document.querySelector('#grenze').addEventListener('click', () => {
    form.elements.bedarf.value = '2491';
    form.elements.kapazitaet.value = '2500';
    form.elements.proben.value = '10';
    form.elements.regel.value = 'inklusive';
    rechnen();
  });
  rechnen();
}
