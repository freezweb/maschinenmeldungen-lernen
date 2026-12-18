import { pruefe } from './pruefung.mjs';

if (typeof document !== 'undefined') {
  const form = document.querySelector('#pruefung');
  const result = document.querySelector('#resultat');
  const table = document.querySelector('#werte');
  const err = document.querySelector('#fehler');
  const zahl = text => {
    const t = text.trim().replace(',', '.');
    if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(t)) throw new RangeError('Bitte eine Dezimalzahl ohne Tausendertrennzeichen eingeben.');
    return Number(t);
  };
  const format = new Intl.NumberFormat('de-DE', {maximumSignificantDigits: 9});
  function rechnen() {
    try {
      const e = form.elements;
      const proben = [{wort1:e.w1.value, wort2:e.w2.value, ref:zahl(e.ref1.value)}];
      if ([e.w3.value,e.w4.value,e.ref2.value].some(v => v.trim())) {
        proben.push({wort1:e.w3.value, wort2:e.w4.value, ref:zahl(e.ref2.value)});
      }
      const {zeilen, treffer} = pruefe(proben, zahl(e.tol.value));
      result.textContent = treffer.length === 0 ? 'Keine Wortfolge passt zu allen Referenzen.' :
        treffer.length === 1 ? 'Passender Kandidat: ' + treffer[0] + '. Am Gerät prüfen.' :
        'Mehrdeutig. Passende Kandidaten: ' + treffer.join(', ') + '. Weitere Referenz nötig.';
      table.replaceChildren();
      for (const [folge, wert] of Object.entries(zeilen[0].werte)) {
        const tr = document.createElement('tr');
        for (const value of [folge, ...zeilen.map(z => Number.isFinite(z.werte[folge]) ? format.format(z.werte[folge]) : 'Nicht endlich'),
          treffer.includes(folge) ? 'Passt' : 'Passt nicht']) {
          const td = document.createElement('td'); td.textContent = value; tr.append(td);
        }
        table.append(tr);
      }
      document.querySelector('#kopf2').hidden = zeilen.length < 2;
      err.textContent = '';
    } catch (e) {
      result.textContent = ''; table.replaceChildren(); document.querySelector('#kopf2').hidden = true;
      err.textContent = e instanceof RangeError ? e.message : 'Prüfung nicht möglich.';
    }
  }
  form.querySelector('fieldset').disabled = false;
  form.addEventListener('submit', ev => {ev.preventDefault(); rechnen();});
  document.querySelector('#beispiel').addEventListener('click', () => {
    form.elements.w3.value = '4120'; form.elements.w4.value = '0000';
    form.elements.ref2.value = '10'; rechnen();
  });
  rechnen();
}
