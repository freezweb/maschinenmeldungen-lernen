const test = require('node:test');
const assert = require('node:assert/strict');
const { initial, assign, events } = require('./core.js');
test('verspäteter A-Wert bleibt bei A nach Wechsel zu B', () => {
  const s = initial(); events.slice(0, 3).forEach(e => assign(s, e));
  assert.equal(s.latest.A.value, 12); assert.equal(s.latest.B.value, 20);
});
test('unsichere Zeitgrenze bleibt unzugeordnet', () => {
  const s = initial(); assert.equal(assign(s, events[3]).status, 'unassigned');
  assert.deepEqual(s.latest, {});
});
test('widersprüchliche Laufkennung wird zurückgehalten', () => {
  assert.equal(assign(initial(), { ...events[1], run: 'A' }).status, 'unassigned');
});
test('älterer Wert überschreibt neueren Wert desselben Laufs nicht', () => {
  const s = initial(); assign(s, events[2]); assign(s, events[0]);
  assert.equal(s.latest.A.value, 12);
});
test('Wiederholung ist idempotent, widersprüchliche Kennung wird abgewiesen', () => {
  const s = initial(); assign(s, events[0]);
  assert.equal(assign(s, events[0]).status, 'duplicate');
  assert.throws(() => assign(s, { ...events[0], value: 99 }));
  assert.equal(s.history.length, 1);
});
test('ohne Laufkennung nur bei eindeutiger Quellzeit zuordnen', () => {
  assert.equal(assign(initial(), { ...events[0], run: null }).run, 'A');
});
test('ungültige Zeit und negative Unsicherheit werden abgewiesen', () => {
  assert.throws(() => assign(initial(), { ...events[0], received: 1 }));
  assert.throws(() => assign(initial(), { ...events[0], uncertainty: -1 }));
});
test('vollständiger Ablauf hält B aktuell', () => {
  const s = initial(); events.forEach(e => assign(s, e));
  assert.equal(s.latest.B.value, 22); assert.equal(s.history[3].run, null);
});
