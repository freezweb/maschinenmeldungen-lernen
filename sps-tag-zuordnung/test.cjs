const test = require('node:test')
const assert = require('node:assert/strict')
const { validate, report } = require('./validate.js')
const header = 'source_tag;target_field;source_type;target_type;source_unit;target_unit'
test('valid, BOM and CRLF', () => {
  const rows = validate('\uFEFF' + header + '\r\nP1;temperature;float32;float32;°C;°C\r\n')
  assert.equal(rows.length, 1); assert.deepEqual(rows[0].issues, [])
})
test('duplicate targets and incompatible source metadata', () => {
  const rows = validate(header + '\nP1;count;int32;int32;pcs;pcs\nP1;count;float32;float64;bar;kPa')
  assert.ok(rows.every(r => r.issues.includes('Zielfeld mehrfach belegt')))
  assert.ok(rows.every(r => r.issues.includes('Widersprüchliche Quellmetadaten')))
  assert.ok(rows[1].issues.includes('Typumwandlung muss geprüft werden'))
  assert.ok(rows[1].issues.includes('Einheit fehlt oder Umrechnung muss geprüft werden'))
})
test('fan-out is allowed when source metadata agrees', () => {
  const rows = validate(header + '\nP1;a;bool;bool;;\nP1;b;bool;bool;;')
  assert.ok(rows.every(r => !r.issues.length))
})
test('quoted CSV, comma separator and unknown type', () => {
  const rows = validate('source_tag,target_field,source_type,target_type,source_unit,target_unit\n"P,1","field ""A""",bad,bool,,')
  assert.equal(rows[0].source, 'P,1'); assert.equal(rows[0].target, 'field "A"')
  assert.ok(rows[0].issues.includes('Unbekannter Datentyp'))
})
test('malformed input is rejected or marked', () => {
  assert.throws(() => validate(header + '\n"unfinished'))
  assert.throws(() => validate('wrong;header'))
  assert.throws(() => validate('x'.repeat(1000001)))
  assert.deepEqual(validate(header + '\nP1;x')[0].issues, ['Falsche Spaltenzahl'])
})
test('report escapes spreadsheet formulas and quotes', () => {
  const result = report([{ line: 2, source: '=1+1', target: '"x"', issues: [] }])
  assert.ok(result.includes('"\'=1+1"')); assert.ok(result.includes('"""x"""'))
})
