const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync(process.argv[2], 'utf8');
const scripts = [...html.matchAll(/<script(?:[^>]*)>([\s\S]*?)<\/script>/g)].map(m => m[1]);
assert.equal(scripts.length, 2);
function setup() {
  const elements = {};
  function element(id) {
    return elements[id] ||= {value:'', valueAsNumber:0, checked:false, handlers:{}, textContent:'',
      addEventListener(type, cb) { this.handlers[type] = cb; }, reset() {}};
  }
  const ctx = vm.createContext({document:{getElementById:element}});
  vm.runInContext(scripts[0], ctx);
  vm.runInContext(scripts[1], ctx);
  element('id').value = 'test-1';
  const sample = {input:100, good:95, rejected:5, rework:2, hold:2, scrap:1, accepted:0};
  for (const [k,v] of Object.entries(sample)) element(k).valueAsNumber = v;
  return {element, submit() { element('form').handlers.submit({preventDefault(){}}); return element('result').textContent; }};
}
test('English UI balances and deduplicates', () => {
  const t = setup();
  assert.match(t.submit(), /Quantities balance.*open: 4, scrap: 1/);
  assert.match(t.submit(), /Identical replay/);
  t.element('rework').valueAsNumber = 1;
  t.element('hold').valueAsNumber = 3;
  assert.match(t.submit(), /different quantities/);
  t.element('reset').handlers.click();
  assert.match(t.submit(), /Quantities balance/);
});
test('approval and quantity errors are explained in English', () => {
  const t = setup();
  t.element('rework').valueAsNumber = 1;
  t.element('accepted').valueAsNumber = 1;
  assert.match(t.submit(), /documented approval/);
  t.element('approved').checked = true;
  assert.match(t.submit(), /Example accepted: 96/);
  t.element('good').valueAsNumber = 94;
  assert.match(t.submit(), /add up to the input/);
});
