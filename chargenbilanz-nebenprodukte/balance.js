(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Chargenbilanz = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  // Store kg as integer grams so decimal rounding cannot create a balance.
  function grams(value) {
    const text = String(value).trim();
    if (!/^\d{1,6}(?:[.,]\d{1,3})?$/.test(text)) throw new Error('Bitte kg mit höchstens drei Nachkommastellen eingeben.');
    const [whole, fraction = ''] = text.replace(',', '.').split('.');
    return Number(whole) * 1000 + Number(fraction.padEnd(3, '0'));
  }
  function calculate(values) {
    const input = grams(values.input);
    const primary = grams(values.primary);
    const secondary = grams(values.secondary);
    const loss = grams(values.loss);
    if (input === 0) throw new Error('Die Eingangsmenge muss größer als null sein.');
    const outputs = primary + secondary;
    return { input, primary, secondary, loss, remainder: input - outputs - loss };
  }
  function kg(grams) {
    return (grams / 1000).toLocaleString('de-DE', { minimumFractionDigits: 3, maximumFractionDigits: 3 });
  }
  return { grams, calculate, kg };
});
