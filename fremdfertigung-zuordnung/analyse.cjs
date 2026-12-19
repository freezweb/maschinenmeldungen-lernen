'use strict'

// © 2026 Anesda Nord UG (haftungsbeschränkt). Siehe ../NOTICE.md.
const ID = /^DEMO-[A-Z0-9][A-Z0-9-]{0,40}$/
const UNITS = new Set(['kg', 'Stk'])
function check(ok, code) { if (!ok) throw Error(code) }
function keys(x, expected) {
  check(x && typeof x === 'object' && !Array.isArray(x) &&
    Object.keys(x).sort().join('|') === [...expected].sort().join('|'), 'struktur_ungueltig')
}
function list(x, min = 0) { check(Array.isArray(x) && x.length >= min && x.length <= 200, 'liste_ungueltig') }
function id(x) { check(typeof x === 'string' && ID.test(x) && x === x.trim(), 'demo_kennung_erforderlich'); return x }
function qty(x) {
  check(typeof x === 'string' && /^(0|[1-9]\d{0,8})(\.\d{1,3})?$/.test(x), 'menge_ungueltig')
  const [a, b = ''] = x.split('.')
  const n = BigInt(a) * 1000n + BigInt(b.padEnd(3, '0'))
  check(n > 0n, 'menge_ungueltig')
  return n
}
function format(n) {
  const f = (n % 1000n).toString().padStart(3, '0').replace(/0+$/, '')
  return (n / 1000n).toString() + (f ? '.' + f : '')
}
function analyse(data, start, direction = 'rueckwaerts') {
  keys(data, ['kind', 'lots', 'steps'])
  check(data.kind === 'HYPOTHETISCH', 'demo_marker_erforderlich')
  check(['vorwaerts', 'rueckwaerts'].includes(direction), 'richtung_ungueltig')
  list(data.lots, 1); list(data.steps)
  const lots = new Map(), producers = new Map(), stepIds = new Set(), warnings = []
  for (const lot of data.lots) {
    keys(lot, ['id', 'unit']); id(lot.id)
    check(!lots.has(lot.id) && UNITS.has(lot.unit), 'charge_ungueltig')
    lots.set(lot.id, lot.unit)
  }
  check(lots.has(id(start)), 'start_unbekannt')
  const documented = [], possible = []
  const addPossible = (a, b) => { check(possible.length < 20000, 'zu_viele_verknuepfungen'); possible.push([a, b]) }
  for (const step of data.steps) {
    keys(step, ['id', 'inputs', 'outputs', 'allocations']); id(step.id)
    check(!stepIds.has(step.id) && !lots.has(step.id), 'vorgang_doppelt')
    stepIds.add(step.id)
    list(step.inputs, 1); list(step.outputs, 1); list(step.allocations)
    const inputs = new Map(), outputs = new Set(), allocated = new Map(), pairs = new Set()
    for (const input of step.inputs) {
      keys(input, ['lot', 'qty']); id(input.lot)
      check(lots.has(input.lot) && !inputs.has(input.lot), 'eingang_ungueltig')
      inputs.set(input.lot, qty(input.qty)); allocated.set(input.lot, 0n)
    }
    for (const out of step.outputs) {
      id(out); check(lots.has(out) && !outputs.has(out) && !producers.has(out) && !inputs.has(out), 'ausgang_ungueltig')
      outputs.add(out); producers.set(out, step.id)
    }
    for (const a of step.allocations) {
      keys(a, ['from', 'to', 'qty']); id(a.from); id(a.to)
      check(inputs.has(a.from) && outputs.has(a.to), 'zuordnung_unbekannt')
      const key = a.from + '|' + a.to
      check(!pairs.has(key), 'zuordnung_doppelt'); pairs.add(key)
      const n = qty(a.qty), total = allocated.get(a.from) + n
      check(total <= inputs.get(a.from), 'zuordnung_ueber_eingang')
      allocated.set(a.from, total)
      documented.push([a.from, a.to]); addPossible(a.from, a.to)
    }
    for (const [from, total] of inputs) {
      const rest = total - allocated.get(from)
      if (rest > 0n) {
        warnings.push({ step: step.id, lot: from, unassigned: format(rest), unit: lots.get(from) })
        for (const to of outputs) addPossible(from, to)
      }
    }
  }
  const graph = edges => {
    const f = new Map([...lots.keys()].map(x => [x, new Set()]))
    const r = new Map([...lots.keys()].map(x => [x, new Set()]))
    for (const [a, b] of edges) { f.get(a).add(b); r.get(b).add(a) }
    return { f, r }
  }
  const all = graph(possible)
  const indegree = new Map([...all.r].map(([k, v]) => [k, v.size]))
  const q = [...indegree].filter(([, n]) => n === 0).map(([k]) => k)
  for (let i = 0; i < q.length; i++) for (const next of all.f.get(q[i])) {
    indegree.set(next, indegree.get(next) - 1)
    if (indegree.get(next) === 0) q.push(next)
  }
  check(q.length === lots.size, 'zyklus_in_verknuepfungen')
  const reach = edges => {
    const seen = new Set([start]), todo = [start]
    for (let i = 0; i < todo.length; i++) for (const next of edges.get(todo[i])) {
      if (!seen.has(next)) { seen.add(next); todo.push(next) }
    }
    return [...seen].filter(x => x !== start).sort()
  }
  const side = direction === 'vorwaerts' ? 'f' : 'r'
  const known = reach(graph(documented)[side]), candidates = reach(all[side]).filter(x => !known.includes(x))
  return { kind: data.kind, start, direction, documented: known, possibleOnly: candidates,
    warnings, completeness: 'nicht_bewiesen' }
}
function explain(data, start, target, direction = 'rueckwaerts') {
  const result = analyse(data, start, direction)
  id(target)
  check(data.lots.some(lot => lot.id === target), 'ziel_unbekannt')
  if (target === start) return { status: 'start', path: [] }
  if (![...result.documented, ...result.possibleOnly].includes(target)) return { status: 'kein_weg', path: [] }
  const units = new Map(data.lots.map(lot => [lot.id, lot.unit]))
  const edges = []
  for (const step of data.steps) {
    const allocated = new Map(step.inputs.map(input => [input.lot, 0n]))
    const explicit = new Set()
    for (const a of step.allocations) {
      allocated.set(a.from, allocated.get(a.from) + qty(a.qty))
      explicit.add(a.from + '|' + a.to)
      edges.push({ step: step.id, from: a.from, to: a.to, kind: 'dokumentiert', qty: a.qty, unit: units.get(a.from) })
    }
    for (const input of step.inputs) {
      const rest = qty(input.qty) - allocated.get(input.lot)
      if (rest > 0n) for (const to of step.outputs) {
        if (!explicit.has(input.lot + '|' + to)) edges.push({ step: step.id, from: input.lot, to, kind: 'moeglich', unassignedInput: format(rest), unit: units.get(input.lot) })
      }
    }
  }
  const search = allowPossible => {
    const adjacency = new Map(data.lots.map(lot => [lot.id, []]))
    for (const edge of edges) {
      if (!allowPossible && edge.kind !== 'dokumentiert') continue
      const from = direction === 'vorwaerts' ? edge.from : edge.to
      const to = direction === 'vorwaerts' ? edge.to : edge.from
      adjacency.get(from).push({ to, edge })
    }
    const previous = new Map([[start, null]]), queue = [start]
    for (let i = 0; i < queue.length; i++) for (const item of adjacency.get(queue[i])) {
      if (previous.has(item.to)) continue
      previous.set(item.to, { from: queue[i], edge: item.edge })
      if (item.to === target) {
        const path = []; let current = target
        while (current !== start) { const p = previous.get(current); path.unshift(p.edge); current = p.from }
        return path
      }
      queue.push(item.to)
    }
    return null
  }
  const documented = search(false)
  return documented ? { status: 'dokumentiert', path: documented } : { status: 'moeglich', path: search(true) || [] }
}
module.exports = { analyse, explain }
