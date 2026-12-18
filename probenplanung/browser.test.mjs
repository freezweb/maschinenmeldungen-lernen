import test from 'node:test';
import assert from 'node:assert/strict';
import { ganzeMenge, browserPlan } from './browser.mjs';
test('strikte Ganzzahlen ohne Rundung', () => {
  assert.equal(ganzeMenge(' 00012 '), 12n);
  assert.equal(ganzeMenge('9007199254740993'), 9007199254740993n);
  for (const text of ['', '-1', '1.5', '1,5', '1e3', '1'.repeat(31)]) {
    assert.throws(() => ganzeMenge(text), RangeError);
  }
});
test('beide Kapazitätsregeln und Grenzen', () => {
  const werte = { bedarf:'2491', kapazitaet:'2500', proben:'10', inklusive:true };
  assert.deepEqual(browserPlan(werte), { chargen:2n, pruefmenge:20n, brutto:2511n });
  assert.deepEqual(browserPlan({...werte, inklusive:false}), { chargen:1n, pruefmenge:10n, brutto:2501n });
  assert.throws(() => browserPlan({...werte, kapazitaet:'10'}), RangeError);
});
