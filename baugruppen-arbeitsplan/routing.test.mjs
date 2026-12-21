import test from 'node:test';
import assert from 'node:assert/strict';
import {checkRouting, routings, scenarios} from './routing.mjs';

test('passende freigegebene Arbeitspläne', () => assert.ok(checkRouting(scenarios.korrekt, routings).every(r => r.ok)));
test('fehlender Arbeitsplan bleibt offen', () => assert.deepEqual(checkRouting(scenarios.fehlend, routings)[1].errors, ['Arbeitsplan fehlt']));
test('Revision und Freigabe getrennt prüfen', () => assert.deepEqual(checkRouting(scenarios.revision, routings)[1].errors, ['Revision stimmt nicht überein','Arbeitsplan ist nicht freigegeben']));
test('fremden Artikel und doppelte Zuordnung erkennen', () => {
  const node = {...scenarios.korrekt[1], routing:'AP-A'};
  assert.equal(checkRouting([node], routings)[0].ok, false);
  assert.equal(checkRouting([node], [...routings, routings[0]])[0].ok, false);
});
test('leere Arbeitsgänge und doppelte Knoten erkennen', () => {
  assert.equal(checkRouting([scenarios.korrekt[0]], [{...routings[0], steps:[]}])[0].ok, false);
  assert.equal(checkRouting([scenarios.korrekt[0], scenarios.korrekt[0]], routings)[1].ok, false);
});
