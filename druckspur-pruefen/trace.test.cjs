const test = require('node:test');
const assert = require('node:assert/strict');
const {analyze, example} = require('./trace.js');
test('Wiederholungen bleiben an derselben Ereigniskennung', () => {
  const r = analyze(example);
  assert.equal(r.length, 3);
  assert.deepEqual(r[0].counts, {scan:1, trigger:2, send:2});
  assert.match(r[0].hints.join(' '), /Mehrere Sendeversuche/);
});
test('Gleiche Produkte und neue Ereignisse bleiben getrennt', () => {
  const r = analyze(example);
  assert.deepEqual(r[1].hints, ['Je ein Eintrag pro Stufe.']);
  assert.equal(r[2].epoch, 'E2');
  assert.match(r[2].hints.join(' '), /Scan im Ausschnitt nicht belegt/);
});
test('Widersprüchliche Produkte und ungültige Daten', () => {
  const r = analyze([...example, {...example[0], product:'B'}]);
  assert.match(r[0].hints.join(' '), /verschiedenen Produkten/);
  assert.throws(() => analyze([{stage:'send'}]));
  assert.throws(() => analyze({}));
  assert.deepEqual(analyze([]), []);
});
