import test from 'node:test';
import assert from 'node:assert/strict';
import { reconcile } from './abgleich.mjs';
import { scenario, descriptions } from './interaktiv.mjs';

const expected = {
  baseline: ['Gleich', 'Nur Fertigung', 'Stand oder Zuordnung klaeren', 'Nur ERP'],
  equal: ['Gleich'],
  replay: ['Gleich'],
  conflict: ['Verlauf klaeren'],
  gap: ['Verlauf klaeren']
};
for (const [name, statuses] of Object.entries(expected)) {
  test(name, () => {
    assert.ok(descriptions[name]);
    assert.deepEqual(reconcile(scenario(name)).map(r => r.status), statuses);
    assert.deepEqual(scenario(name), scenario(name));
  });
}
test('reject unknown scenario and non-demo records', () => {
  assert.throws(() => scenario('unknown'));
  const data = scenario('equal');
  data.fertigung[0].event = 'LIVE-1';
  assert.throws(() => reconcile(data));
});
