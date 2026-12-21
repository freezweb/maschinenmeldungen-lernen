'use strict'
const test = require('node:test')
const assert = require('node:assert/strict')
const { auswerten } = require('./pruefung.cjs')
const { auftraege: a, versand: v, r1, r2, szenarien: s } = require('./beispiel.cjs')
test('Versand allein gibt keine Folgeoperation frei', () => {
  assert.deepEqual(auswerten(a, v).map(x => x.folgeoperation), ['gesperrt', 'gesperrt'])
})
test('Teilmengen bleiben am richtigen Auftrag', () => {
  const [x,y] = auswerten(a, s[1].ereignisse)
  assert.equal(x.gut, 6); assert.equal(x.beim_lieferant, 4)
  assert.equal(y.gut, 0); assert.equal(y.beim_lieferant, 8)
})
test('vollständiger Rücklauf gibt nur A rechnerisch frei', () => {
  assert.deepEqual(auswerten(a, s[2].ereignisse).map(x => x.folgeoperation), ['rechnerisch_frei', 'gesperrt'])
})
test('identische Wiederholung zählt einmal', () => assert.deepEqual(auswerten(a, s[2].ereignisse), auswerten(a, s[3].ereignisse)))
test('widersprüchliche Ereignis-ID stoppt', () => assert.throws(() => auswerten(a, [...v, r1, { ...r1, gut: 5 }]), /kennung_widerspruch/))
test('zu hoher Rücklauf stoppt', () => assert.throws(() => auswerten(a, [...v, { ...r1, gut: 11 }]), /ruecklauf_ueber_versand/))
test('Storno stellt früheren Stand wieder her', () => assert.deepEqual(auswerten(a, s[1].ereignisse), auswerten(a, s[4].ereignisse)))
test('Storno fremden Auftrags stoppt', () => assert.throws(() => auswerten(a, [...v, r1,
  { id: 'DEMO-S', art: 'storno', auftrag: 'DEMO-B', bezug: 'DEMO-R1' }]), /storno_bezug/))
test('zweites Storno stoppt', () => assert.throws(() => auswerten(a, [...s[4].ereignisse,
  { id: 'DEMO-S2', art: 'storno', auftrag: 'DEMO-A', bezug: 'DEMO-R2' }]), /storno_bezug/))
test('Ausschuss gibt Folgeoperation nicht frei', () => {
  const [x] = auswerten(a, s[5].ereignisse)
  assert.equal(x.schlecht, 1); assert.equal(x.folgeoperation, 'gesperrt')
})
test('Versand über Soll stoppt', () => assert.throws(() => auswerten(a, [...v,
  { id: 'DEMO-V3', art: 'versand', auftrag: 'DEMO-A', menge: 1 }]), /versand_ueber_soll/))
test('unbekannter Auftrag stoppt', () => assert.throws(() => auswerten(a, [{ ...r2, auftrag: 'DEMO-Z' }]), /kennung/))
