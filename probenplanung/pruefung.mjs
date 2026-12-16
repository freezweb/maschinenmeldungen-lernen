import test from 'node:test';
import assert from 'node:assert/strict';
import { planeProben } from './planung.mjs';

const plan = (bedarf, kapazitaet, proben, kapazitaetEnthaeltProben = true) =>
  planeProben({ bedarf, kapazitaet, proben, kapazitaetEnthaeltProben });

test('drei Chargen mit Proben innerhalb der Kapazität', () => {
  assert.deepEqual(plan(6000n, 2500n, 10n), { chargen: 3n, pruefmenge: 30n, brutto: 6030n });
});
test('Grenze und zusätzliche Charge bei einem weiteren Stück', () => {
  assert.deepEqual(plan(2490n, 2500n, 10n), { chargen: 1n, pruefmenge: 10n, brutto: 2500n });
  assert.deepEqual(plan(2491n, 2500n, 10n), { chargen: 2n, pruefmenge: 20n, brutto: 2511n });
});
test('Kapazität ohne Proben und leerer Bedarf', () => {
  assert.deepEqual(plan(2500n, 2500n, 10n, false), { chargen: 1n, pruefmenge: 10n, brutto: 2510n });
  assert.deepEqual(plan(0n, 2500n, 10n), { chargen: 0n, pruefmenge: 0n, brutto: 0n });
});
test('ungültige Eingaben werden abgewiesen', () => {
  for (const args of [[1n, 0n, 0n], [1n, 10n, 10n], [1n, 10n, 11n], [-1n, 10n, 0n], [1, 10n, 0n]]) {
    assert.throws(() => plan(...args), RangeError);
  }
  assert.throws(() => planeProben({ bedarf: 1n, kapazitaet: 10n, proben: 1n }), RangeError);
});
test('wiederholte Berechnung addiert keine Proben doppelt', () => {
  const eingabe = { bedarf: 1000n, kapazitaet: 2000n, proben: 10n, kapazitaetEnthaeltProben: true };
  const erstes = planeProben(eingabe);
  assert.deepEqual(planeProben(eingabe), erstes);
  assert.equal(eingabe.bedarf, 1000n);
});
