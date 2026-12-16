import test from 'node:test';
import assert from 'node:assert/strict';
import { pruefeUebergabe } from './pruefung.mjs';

const m = (revision = 1, status = 'offen') => ({ id: 'DEMO-A', revision, status, schicht: 'SPAET' });
const b = (revision = 1, schicht = 'NACHT') => ({ id: 'DEMO-A', revision, schicht });
test('offene Meldung bleibt trotz Empfang offen', () => {
  assert.deepEqual(pruefeUebergabe([m()], [b()]), [{ id: 'DEMO-A', revision: 1, status: 'offen', empfangNaechsteSchicht: true, offenWeiterzugeben: true }]);
});
test('alter Empfang bestaetigt keine neue Revision', () => {
  assert.equal(pruefeUebergabe([m(2), m(1)], [b(1)])[0].empfangNaechsteSchicht, false);
});
test('geklaert ist eine eigene Meldung, auch ohne Empfang', () => {
  assert.deepEqual(pruefeUebergabe([m(1), m(2, 'geklaert')], [])[0], {
    id: 'DEMO-A', revision: 2, status: 'geklaert', empfangNaechsteSchicht: false, offenWeiterzugeben: false,
  });
});
test('Empfang einer anderen Schicht gilt nicht fuer NACHT', () => {
  assert.equal(pruefeUebergabe([m()], [b(1, 'FRUEH')])[0].empfangNaechsteSchicht, false);
});
test('doppelte Empfangsmeldung wird nicht doppelt gezaehlt', () => {
  assert.deepEqual(pruefeUebergabe([m()], [b(), b()]), pruefeUebergabe([m()], [b()]));
});
test('doppelte Revision und unbekannter Empfang sind Fehler', () => {
  assert.throws(() => pruefeUebergabe([m(), m()], []));
  assert.throws(() => pruefeUebergabe([m()], [b(2)]));
});
test('ungueltige Eingaben werden abgewiesen', () => {
  for (const x of [null, { ...m(), revision: 0 }, { ...m(), status: 'fertig' }, { ...m(), id: 'REAL' }]) {
    assert.throws(() => pruefeUebergabe([x], []));
  }
  assert.throws(() => pruefeUebergabe(null, []));
});
test('leere Listen liefern keine Meldungen', () => assert.deepEqual(pruefeUebergabe([], []), []));
