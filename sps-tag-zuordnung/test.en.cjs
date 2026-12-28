const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const mapping = require('./validate.js')
const messages = require('./messages.en.js')

test('all validator messages have English translations', () => {
  const source = fs.readFileSync(require.resolve('./validate.js'), 'utf8')
  const matches = [...source.matchAll(/(?:throw new Error\(|issues\.push\()'([^']+)'/g)]
  assert.ok(matches.length >= 13)
  for (const [, message] of matches) assert.ok(messages.messages[message], message)
  assert.equal(messages.translate('unknown'), 'Unrecognized validation message.')
})

test('findings and failures retain the same validation semantics', () => {
  const header = 'source_tag;target_field;source_type;target_type;source_unit;target_unit'
  const rows = mapping.validate(header + '\nP1;x;float32;float64;bar;kPa\nP1;x;int32;int32;pcs;pcs')
  const translated = rows.flatMap(r => r.issues.map(messages.translate))
  assert.ok(translated.includes('Target field used more than once'))
  assert.ok(translated.includes('Conflicting source metadata'))
  assert.ok(translated.includes('Type conversion needs review'))
  assert.ok(translated.includes('Unit missing or conversion needs review'))
  assert.throws(() => mapping.validate('bad'), e => messages.translate(e.message).startsWith('Invalid CSV'))
})

test('English UI checks the sample locally and enables a report', () => {
  const elements = new Map()
  function element (id) {
    if (!elements.has(id)) elements.set(id, {
      value: '', disabled: false, textContent: '', handlers: {},
      addEventListener (event, fn) { this.handlers[event] = fn },
      replaceChildren () {}, append (child) { this.lastChild = child }
    })
    return elements.get(id)
  }
  const document = {
    getElementById: element,
    createElement: tag => element(Symbol(tag)),
    createDocumentFragment: () => element(Symbol('fragment'))
  }
  vm.runInNewContext(fs.readFileSync(require.resolve('./ui.en.js'), 'utf8'),
    { document, TagMapping: mapping, TagMessagesEn: messages })
  element('sample').handlers.click()
  element('check').handlers.click()
  assert.match(element('status').textContent, /4 records checked, 3 need review/)
  assert.equal(element('download').disabled, false)
  element('csv').value = 'bad'
  element('csv').handlers.input()
  element('check').handlers.click()
  assert.match(element('status').textContent, /Invalid CSV/)
  assert.equal(element('download').disabled, true)
})
