'use strict'
const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const path = require('node:path')
test('generated browser view renders and responds to selection', () => {
  const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8')
  const script = html.match(/<script>([\s\S]*?)<\/script>/)[1]
  class Element {
    constructor () { this.children = []; this.events = {}; this.value = ''; this.textContent = '' }
    append (child) { this.children.push(child) }
    replaceChildren () { this.children = [] }
    addEventListener (name, fn) { this.events[name] = fn }
  }
  const elements = Object.fromEntries(['lot', 'direction', 'known', 'possible', 'warnings', 'summary', 'target', 'path'].map(x => [x, new Element()]))
  elements.direction.value = 'rueckwaerts'
  const document = { getElementById: id => elements[id], createElement: () => new Element() }
  vm.runInNewContext(script, { document })
  assert.equal(elements.lot.value, 'DEMO-HART-B')
  assert.ok(elements.possible.children.some(x => x.textContent === 'DEMO-ROH-A'))
  assert.ok(elements.path.children.some(x => x.textContent.includes('möglich, offener Eingang 6 kg')))
  elements.lot.value = 'DEMO-HART-A'; elements.direction.value = 'vorwaerts'
  elements.lot.events.change()
  assert.ok(elements.known.children.some(x => x.textContent === 'DEMO-LIEFERUNG'))
  assert.match(elements.summary.textContent, /nicht belegt/)
})
