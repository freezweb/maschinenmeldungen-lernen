const test = require('node:test');
const assert = require('node:assert/strict');
const {pruefen} = require('./pruefen.cjs');
const alt = {erfassung:'E', version:1, maschine:'M', zaehler:5, einheit:'Stk'};
const neu = {...alt, version:2, auftrag:'A'};

test('gleiche Basis und expliziter Auftrag sind vergleichbar', () => {
  assert.equal(pruefen([alt, neu])[0].status, 'vergleichbar');
});
test('identische Wiederholung bleibt sichtbar', () => {
  assert.equal(pruefen([alt, neu, neu])[0].wiederholungen, 1);
});
test('abweichende Basis wird nicht übernommen', () => {
  assert.ok(pruefen([alt, {...neu, zaehler:6}])[0].gruende.includes('basis_abweichend'));
});
test('widersprüchliche Aufträge sperren die ganze Gruppe', () => {
  assert.ok(pruefen([alt, neu, {...neu, auftrag:'B'}])[0].gruende.includes('widerspruch_innerhalb_version'));
});
test('fehlende Version und ungültige Zeile bleiben offen', () => {
  assert.equal(pruefen([alt])[0].status, 'klaeren');
  assert.ok(pruefen([alt, neu, {...neu, zaehler:-1}])[0].gruende.includes('ungueltige_meldung'));
});
test('unbekannte Felder und Einheiten werden nicht still ignoriert', () => {
  for (const falsch of [{...neu, einheit:'kg'}, {...neu, zusatz:1}, {...neu, version:3}, {...neu, auftrag:''}])
    assert.equal(pruefen([alt, falsch])[0].status, 'klaeren');
});
test('Kennungen werden nicht aus Zählerständen abgeleitet', () => {
  assert.equal(pruefen([alt, {...neu, erfassung:'F'}]).filter(r => r.status === 'klaeren').length, 2);
  assert.throws(() => pruefen([{...alt, erfassung:''}]));
});
test('Grenzen und Eingabe bleiben erhalten', () => {
  const input = [alt, neu], before = JSON.stringify(input);
  pruefen(input); assert.equal(JSON.stringify(input), before);
  assert.throws(() => pruefen([])); assert.throws(() => pruefen(Array(101).fill(alt)));
});
