const test = require('node:test');
const assert = require('node:assert/strict');
const {compare, expected, sample} = require('./rezeptabgleich.js');
test('passende Rückmeldung', () => assert.deepEqual(compare(expected, sample()), []));
test('Toleranzgrenze inklusive', () => {
  const a = sample(); a.parameters[0].value = 182;
  assert.deepEqual(compare(expected, a), []);
});
test('Wert außerhalb der Toleranz', () => {
  const a = sample(); a.parameters[0].value = 183;
  assert.match(compare(expected, a).join(' '), /Toleranz/);
});
test('Revision und Datenqualität', () => {
  const a = sample(); a.revision = 'R2'; a.quality = 'uncertain';
  assert.equal(compare(expected, a).length, 2);
});
test('fehlender, doppelter und unbekannter Parameter', () => {
  const a = sample(); a.parameters = [a.parameters[0], a.parameters[0], {key:'X',value:1,unit:'x'}];
  const text = compare(expected, a).join(' ');
  assert.match(text, /doppelter/); assert.match(text, /Druck fehlt/); assert.match(text, /unerwarteter/);
});
test('Einheiten und nicht numerische Werte', () => {
  const a = sample(); a.parameters[0].unit = 'K'; a.parameters[1].value = '80';
  assert.equal(compare(expected, a).length, 2);
});
test('falsche Maschine und Auftrag', () => {
  const a = sample(); a.machine = 'M-05'; a.order = 'FA-109';
  assert.equal(compare(expected, a).length, 2);
});
test('ungültige Sollvorgabe und leere Liste', () => {
  const b = structuredClone(expected); b.parameters[0].tolerance = -1;
  assert.match(compare(b, sample()).join(' '), /Ungültiger Soll/);
  b.parameters = []; assert.ok(compare(b, sample()).length);
});
