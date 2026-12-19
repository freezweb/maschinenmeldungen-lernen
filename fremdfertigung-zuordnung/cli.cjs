'use strict'
const fs = require('node:fs')
const path = require('node:path')
const { analyse, explain } = require('./analyse.cjs')
try {
  const [file, start, direction = 'rueckwaerts', target, ...extra] = process.argv.slice(2)
  if (!file || !start || extra.length) throw Error('aufruf_ungueltig')
  const stat = fs.statSync(file)
  if (!stat.isFile() || stat.size > 131072) throw Error('dateigroesse_ungueltig')
  const bytes = fs.readFileSync(file)
  if (bytes.length > 131072) throw Error('dateigroesse_ungueltig')
  const data = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes))
  console.log(JSON.stringify(target ? explain(data, start, target, direction) : analyse(data, start, direction), null, 2))
} catch (error) {
  console.error(JSON.stringify({ fehler: error instanceof SyntaxError ? 'json_ungueltig' : 'pruefung_abgebrochen', ergebnis: 'nicht_erstellt' }))
  process.exitCode = 1
}
