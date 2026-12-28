/* Local CSV validation only. No PLC or network connection. */
;(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory()
  else root.TagMapping = factory()
})(globalThis, function () {
  'use strict'
  const columns = ['source_tag', 'target_field', 'source_type', 'target_type', 'source_unit', 'target_unit']
  const types = new Set(['bool', 'int32', 'int64', 'float32', 'float64', 'string', 'timestamp'])

  function parse (input, separator) {
    const rows = []
    let row = [], field = '', quoted = false, closed = false
    const add = () => { row.push(field); field = ''; closed = false }
    const end = () => { add(); rows.push(row); row = [] }
    for (let i = 0; i < input.length; i++) {
      const c = input[i]
      if (quoted) {
        if (c === '"' && input[i + 1] === '"') { field += '"'; i++ }
        else if (c === '"') { quoted = false; closed = true }
        else field += c
      } else if (c === separator) add()
      else if (c === '\r' || c === '\n') {
        if (c === '\r' && input[i + 1] === '\n') i++
        end()
      } else if (closed) throw new Error('Unerwartetes Zeichen nach Anführungszeichen.')
      else if (c === '"') {
        if (field) throw new Error('Anführungszeichen innerhalb eines unzitierten Feldes.')
        quoted = true
      } else field += c
    }
    if (quoted) throw new Error('Nicht geschlossenes Anführungszeichen.')
    if (row.length || field || closed) end()
    return rows
  }

  function validate (text) {
    if (typeof text !== 'string' || text.length > 1000000) throw new Error('Maximal 1.000.000 Zeichen erlaubt.')
    text = text.replace(/^\uFEFF/, '')
    const candidates = [';', ','].map(separator => {
      try { return { separator, rows: parse(text, separator) } } catch (error) { return { error } }
    })
    const parsed = candidates.find(c => c.rows && c.rows[0] && c.rows[0].length === columns.length &&
      columns.every(k => c.rows[0].map(v => v.trim()).includes(k)))
    if (!parsed) throw new Error('CSV oder Kopfzeile ungültig. Erwartet werden die sechs Spalten aus dem Beispiel.')
    const [header, ...body] = parsed.rows
    if (body.length > 10000) throw new Error('Maximal 10.000 Datenzeilen erlaubt.')
    const keys = header.map(v => v.trim())
    const records = body.map((values, i) => ({ line: i + 2, values, issues: [] }))
      .filter(r => r.values.some(v => v.trim()))
    const targets = new Map(), sources = new Map()
    for (const r of records) {
      if (r.values.length !== keys.length) { r.issues.push('Falsche Spaltenzahl'); continue }
      r.data = Object.fromEntries(keys.map((k, i) => [k, r.values[i].trim()]))
      const d = r.data
      if (!d.source_tag || !d.target_field) r.issues.push('Quelltag oder Zielfeld fehlt')
      if (!types.has(d.source_type) || !types.has(d.target_type)) r.issues.push('Unbekannter Datentyp')
      else if (d.source_type !== d.target_type) r.issues.push('Typumwandlung muss geprüft werden')
      if (d.source_unit !== d.target_unit) r.issues.push('Einheit fehlt oder Umrechnung muss geprüft werden')
      if (d.target_field) {
        if (!targets.has(d.target_field)) targets.set(d.target_field, [])
        targets.get(d.target_field).push(r)
      }
      if (d.source_tag) {
        if (!sources.has(d.source_tag)) sources.set(d.source_tag, [])
        sources.get(d.source_tag).push(r)
      }
    }
    for (const group of targets.values()) if (group.length > 1) {
      for (const r of group) r.issues.push('Zielfeld mehrfach belegt')
    }
    for (const group of sources.values()) {
      const signatures = new Set(group.map(r => JSON.stringify([r.data.source_type, r.data.source_unit])))
      if (signatures.size > 1) for (const r of group) r.issues.push('Widersprüchliche Quellmetadaten')
    }
    return records.map(r => ({ line: r.line, source: r.data?.source_tag || '',
      target: r.data?.target_field || '', issues: r.issues }))
  }

  function csvCell (value) {
    let s = String(value)
    if (/^[\s]*[=+\-@]/.test(s) || /^[\t\r\n]/.test(s)) s = "'" + s
    return '"' + s.replace(/"/g, '""') + '"'
  }
  function report (rows) {
    return [['record', 'source_tag', 'target_field', 'findings'],
      ...rows.map(r => [r.line, r.source, r.target, r.issues.join(' | ') || 'OK'])]
      .map(row => row.map(csvCell).join(';')).join('\r\n') + '\r\n'
  }
  return { validate, report }
})
