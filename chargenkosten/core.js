/* Local teaching example. No network, persistence or inventory booking. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.ChargenKosten = factory();
})(globalThis, function () {
  'use strict';
  function decimal(value, digits, label) {
    if (typeof value !== 'string' || !new RegExp('^\\d{1,6}(?:[.,]\\d{1,' + digits + '})?$').test(value.trim()))
      throw new Error(label + ': nichtnegative Zahl mit höchstens ' + digits + ' Nachkommastellen erforderlich.');
    const [whole, fraction = ''] = value.trim().replace(',', '.').split('.');
    return BigInt(whole) * 10n ** BigInt(digits) + BigInt(fraction.padEnd(digits, '0') || '0');
  }
  function format(n, digits, minimum = 0) {
    const s = n.toString().padStart(digits + 1, '0');
    const fraction = s.slice(-digits).replace(/0+$/, '').padEnd(minimum, '0');
    return s.slice(0, -digits) + (fraction ? ',' + fraction : '');
  }
  function round(n, d) { return (n * 2n + d) / (2n * d); }
  function calculate(rows, unit) {
    if (!['kg', 'Stück'].includes(unit)) throw new Error('Unbekannte Einheit.');
    if (!Array.isArray(rows) || rows.length < 1 || rows.length > 50) throw new Error('1 bis 50 Chargen erforderlich.');
    const seen = new Set(); let quantity = 0n, value = 0n;
    const lines = rows.map((r) => {
      const id = typeof r.id === 'string' ? r.id.trim() : '';
      if (!id || id.length > 40 || seen.has(id)) throw new Error('Jede Charge braucht eine eindeutige Kennung (maximal 40 Zeichen).');
      seen.add(id);
      const q = decimal(r.quantity, 3, 'Menge');
      if (q === 0n || (unit === 'Stück' && q % 1000n !== 0n)) throw new Error('Menge muss positiv sein; Stück nur ganzzahlig.');
      const p = decimal(r.price, 2, 'Preis');
      quantity += q; value += q * p;
      return {id, quantity: format(q, 3), price: format(p, 2, 2), exactValue: format(q * p, 5, 2)};
    });
    return {unit, lines, quantity: format(quantity, 3), totalExact: format(value, 5, 2),
      totalRounded: format(round(value, 1000n), 2, 2),
      average: format(round(value * 100n, quantity), 4, 4)};
  }
  return {calculate};
});
