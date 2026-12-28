;(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory()
  else root.TagMessagesEn = factory()
})(globalThis, function () {
  'use strict'
  const messages = {
    'Unerwartetes Zeichen nach Anführungszeichen.': 'Unexpected character after a quoted field.',
    'Anführungszeichen innerhalb eines unzitierten Feldes.': 'Quote inside an unquoted field.',
    'Nicht geschlossenes Anführungszeichen.': 'Unclosed quote.',
    'Maximal 1.000.000 Zeichen erlaubt.': 'Maximum input size is 1,000,000 characters.',
    'CSV oder Kopfzeile ungültig. Erwartet werden die sechs Spalten aus dem Beispiel.': 'Invalid CSV or header. Use the six columns in the sample.',
    'Maximal 10.000 Datenzeilen erlaubt.': 'Maximum input size is 10,000 data rows.',
    'Falsche Spaltenzahl': 'Wrong number of columns',
    'Quelltag oder Zielfeld fehlt': 'Source tag or target field missing',
    'Unbekannter Datentyp': 'Unknown data type',
    'Typumwandlung muss geprüft werden': 'Type conversion needs review',
    'Einheit fehlt oder Umrechnung muss geprüft werden': 'Unit missing or conversion needs review',
    'Zielfeld mehrfach belegt': 'Target field used more than once',
    'Widersprüchliche Quellmetadaten': 'Conflicting source metadata'
  }
  function translate (message) {
    return Object.prototype.hasOwnProperty.call(messages, message) ? messages[message] : 'Unrecognized validation message.'
  }
  return { translate, messages }
})
