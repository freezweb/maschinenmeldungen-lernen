(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.QuantityEnglish = api;
})(globalThis, function () {
  'use strict';
  const translations = {
    'Klärung':'Review required', 'Übereinstimmend':'Matching',
    'Quelle fehlt':'Source missing', 'Widerspruch innerhalb derselben Version':'Conflicting reports in the same version',
    'Versionsfolge unvollständig':'Incomplete version sequence',
    'Auftrag wechselt innerhalb der Meldung':'Order changes within the event',
    'Auftrag verschieden':'Different orders', 'Versionsstände verschieden':'Different versions',
    'Mengen verschieden':'Different quantities', 'Meldungsliste fehlt':'Report list missing',
    'Ungültige Kennung, Version oder Menge':'Invalid identifier, version or quantity',
    'Eingabe fehlt':'Input missing', 'CSV zu groß oder fehlt':'CSV missing or too large',
    'Ungültige CSV-Anführungszeichen':'Invalid CSV quoting', 'Nicht geschlossenes CSV-Feld':'Unclosed CSV field',
    'CSV-Kopf entspricht nicht dem Muster':'CSV header does not match the sample',
    'Auftrag, Einheit, Startmenge und Arbeitsgänge prüfen.':'Check order, unit, starting quantity and operations.',
    'Eindeutige Arbeitsgänge und nichtnegative Stückzahlen erforderlich.':'Unique operations and nonnegative quantities are required.',
    'Gesamtbilanz ist nicht geschlossen.':'The overall balance does not reconcile.'
  };
  function translate(s) {
    if (Object.hasOwn(translations,s)) return translations[s];
    if (s.startsWith('Maschine: ')) return 'Machine: ' + translate(s.slice(10));
    if (s.startsWith('Mengen ergeben nicht die bearbeitete Gesamtmenge: ')) return s.replace(
      'Mengen ergeben nicht die bearbeitete Gesamtmenge: ', 'Quantities do not sum to the processed total: ');
    if (s.startsWith('Mengenbilanz im Arbeitsgang ') && s.endsWith(' ist nicht geschlossen.'))
      return 'Quantity balance does not reconcile in operation ' +
        s.slice('Mengenbilanz im Arbeitsgang '.length, -' ist nicht geschlossen.'.length) + '.';
    for (const [de,en] of [['Falsche Spaltenzahl in Zeile ','Wrong column count on line '],
      ['Ungültige ganze Zahl in Zeile ','Invalid integer on line '],
      ['Ungültige Kennung in Zeile ','Invalid identifier on line ']])
      if (s.startsWith(de)) return en + s.slice(de.length);
    return s;
  }
  function rows(data) {
    return data.map(r => ({...r, status:translate(r.status), issues:r.issues.map(translate)}));
  }
  function csv(data, report) {
    const header = ['Event','Status','Review reason','Machine order','Machine version','Machine total',
      'Machine good','Machine scrap','Machine rework','ERP order','ERP version','ERP total','ERP good','ERP scrap','ERP rework'];
    const originalHeader = report.csv([]), result = report.csv(rows(data));
    if (!result.startsWith(originalHeader)) throw Error('Unexpected report format');
    return '\ufeff' + header.map(x => '"' + x + '"').join(';') + '\r\n' + result.slice(originalHeader.length);
  }
  function stages(input, core) {
    if (!input || input.unit !== 'pieces' || !Array.isArray(input.operations))
      throw Error(translate('Auftrag, Einheit, Startmenge und Arbeitsgänge prüfen.'));
    const result = core.pruefe({auftrag:input.order,einheit:'Stück',start:input.start,
      schritte:input.operations.map(s => s && ({id:s.id,eingang:s.input,gut:s.good,ausschuss:s.scrap,offen:s.open}))});
    return {order:result.auftrag,unit:'pieces',start:result.start,finished:result.fertigGemeldet,
      scrap:result.ausschuss,inProgress:result.zwischen,operations:result.schritte.map(s =>
        ({id:s.id,input:s.eingang,good:s.gut,scrap:s.ausschuss,open:s.offen}))};
  }
  return {translate,rows,csv,stages};
});
