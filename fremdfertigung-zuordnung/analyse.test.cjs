'use strict'
const test = require('node:test')
const assert = require('node:assert/strict')
const { analyse, explain } = require('./analyse.cjs')
const demo = require('./demo.json')
const copy = () => structuredClone(demo)

test('documented and possible paths stay distinct across subcontract stages', () => {
  const r = analyse(demo, 'DEMO-LIEFERUNG')
  assert.deepEqual(r.documented, ['DEMO-BESCHICHTET', 'DEMO-FRAESEN', 'DEMO-HART-A', 'DEMO-ROH-A', 'DEMO-ROH-B'])
  assert.deepEqual(r.possibleOnly, [])
  assert.deepEqual(r.warnings, [{ step: 'DEMO-HARTEN', lot: 'DEMO-FRAESEN', unassigned: '6', unit: 'kg' }])
  assert.equal(r.completeness, 'nicht_bewiesen')
})
test('unassigned remainder reaches the other output only as possible', () => {
  const r = analyse(demo, 'DEMO-HART-B')
  assert.deepEqual(r.documented, [])
  assert.deepEqual(r.possibleOnly, ['DEMO-FRAESEN', 'DEMO-ROH-A', 'DEMO-ROH-B'])
})
test('forward query keeps the sibling branch separate', () => {
  const r = analyse(demo, 'DEMO-HART-A', 'vorwaerts')
  assert.deepEqual(r.documented, ['DEMO-BESCHICHTET', 'DEMO-LIEFERUNG'])
  assert.deepEqual(r.possibleOnly, [])
})
test('full explicit allocation removes uncertainty for that input', () => {
  const d = copy()
  d.steps[1].allocations.push({ from: 'DEMO-FRAESEN', to: 'DEMO-HART-B', qty: '6' })
  const r = analyse(d, 'DEMO-HART-B')
  assert.deepEqual(r.possibleOnly, [])
  assert.deepEqual(r.warnings, [])
  assert.ok(r.documented.includes('DEMO-ROH-A'))
})
test('decimal quantities use exact arithmetic', () => {
  const d = copy()
  d.steps[1].inputs[0].qty = '0.3'
  d.steps[1].allocations[0].qty = '0.1'
  d.steps[1].allocations.push({ from: 'DEMO-FRAESEN', to: 'DEMO-HART-B', qty: '0.2' })
  assert.deepEqual(analyse(d, 'DEMO-HART-B').warnings, [])
})
test('over-allocation and duplicate links are rejected', () => {
  const d = copy(); d.steps[1].allocations[0].qty = '11'
  assert.throws(() => analyse(d, 'DEMO-HART-A'), /zuordnung_ueber_eingang/)
  const e = copy(); e.steps[1].allocations.push(e.steps[1].allocations[0])
  assert.throws(() => analyse(e, 'DEMO-HART-A'), /zuordnung_doppelt/)
})
test('missing references and cycles are rejected', () => {
  const d = copy(); d.steps[1].outputs.push('DEMO-FEHLT')
  assert.throws(() => analyse(d, 'DEMO-HART-A'), /ausgang_ungueltig/)
  const e = copy(); e.steps.push({ id: 'DEMO-ZYKLUS', inputs: [{ lot: 'DEMO-LIEFERUNG', qty: '1' }], outputs: ['DEMO-ROH-A'], allocations: [] })
  assert.throws(() => analyse(e, 'DEMO-HART-A'), /zyklus/)
})
test('rejects invalid quantities, units and non-demo records', () => {
  for (const value of ['-1', '0', '1,5', '0.0001', 3]) {
    const d = copy(); d.steps[0].inputs[0].qty = value
    assert.throws(() => analyse(d, 'DEMO-HART-A'), /menge_ungueltig/)
  }
  const d = copy(); d.lots[0].unit = 'm'
  assert.throws(() => analyse(d, 'DEMO-HART-A'), /charge_ungueltig/)
  const e = copy(); e.kind = 'REAL'
  assert.throws(() => analyse(e, 'DEMO-HART-A'), /demo_marker/)
})
test('unknown start and a second producer are rejected', () => {
  assert.throws(() => analyse(demo, 'DEMO-UNBEKANNT'), /start_unbekannt/)
  const d = copy(); d.steps[2].outputs.push('DEMO-HART-B')
  assert.throws(() => analyse(d, 'DEMO-HART-A'), /ausgang_ungueltig/)
})

test('explanation preserves material direction when tracing backwards', () => {
  const r = explain(demo, 'DEMO-LIEFERUNG', 'DEMO-ROH-A')
  assert.equal(r.status, 'dokumentiert')
  assert.deepEqual(r.path.map(x => x.step), ['DEMO-VERSAND', 'DEMO-BESCHICHTEN', 'DEMO-HARTEN', 'DEMO-SAEGEN'])
  assert.equal(r.path[0].to, 'DEMO-LIEFERUNG')
  assert.equal(r.path[0].qty, '4')
})

test('possible explanation identifies unassigned input without inventing output quantity', () => {
  const r = explain(demo, 'DEMO-HART-B', 'DEMO-ROH-A')
  assert.equal(r.status, 'moeglich')
  assert.deepEqual(r.path[0], { step: 'DEMO-HARTEN', from: 'DEMO-FRAESEN', to: 'DEMO-HART-B', kind: 'moeglich', unassignedInput: '6', unit: 'kg' })
  assert.equal(r.path[1].kind, 'dokumentiert')
  assert.equal(r.path[0].qty, undefined)
})

test('explanation handles disconnected, identical and unknown targets', () => {
  assert.equal(explain(demo, 'DEMO-HART-A', 'DEMO-HART-B', 'vorwaerts').status, 'kein_weg')
  assert.equal(explain(demo, 'DEMO-HART-A', 'DEMO-HART-A').status, 'start')
  assert.throws(() => explain(demo, 'DEMO-HART-A', 'DEMO-FEHLT'), /ziel_unbekannt/)
})
