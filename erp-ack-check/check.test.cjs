const test = require('node:test');
const assert = require('node:assert/strict');
const { scenarios, choices, evaluate } = require('./check.js');
const expected = { timeout: 'pending', matched: 'confirm', conflict: 'review', unavailable: 'pending', absent: 'retry' };
assert.deepEqual(Object.keys(scenarios).sort(), Object.keys(expected).sort());
for (const [scenario, item] of Object.entries(scenarios)) {
  for (const choice of Object.keys(choices)) {
    test(`${scenario}: ${choice}`, () => {
      const result = evaluate(scenario, choice);
      assert.equal(result.correct, choice === expected[scenario]);
      assert.ok(result.explanation.length > 30);
    });
  }
}
test('invalid inputs are rejected', () => {
  assert.throws(() => evaluate('__proto__', 'pending'));
  assert.throws(() => evaluate('timeout', 'unknown'));
});
test('browser controls reset and explain a conflict without submitting', () => {
  const vm = require('node:vm');
  const fs = require('node:fs');
  const path = require('node:path');
  const controls = {
    '#scenario': { value: 'timeout', addEventListener(name, fn) { this[name] = fn; } },
    '#observation': {}, '#feedback': {},
    '#check': { hidden: true, addEventListener(name, fn) { this[name] = fn; } }
  };
  const radios = Object.keys(choices).map(value => ({ value, checked: false }));
  const document = {
    querySelector(selector) {
      if (selector === 'input[name="choice"]:checked') return radios.find(r => r.checked);
      return controls[selector];
    },
    querySelectorAll() { return radios; }
  };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, 'check.js'), 'utf8'), { document });
  assert.equal(controls['#check'].hidden, false);
  controls['#scenario'].value = 'conflict';
  controls['#scenario'].change();
  assert.match(controls['#observation'].textContent, /15 pieces/);
  radios.find(r => r.value === 'review').checked = true;
  let prevented = false;
  controls['#check'].submit({ preventDefault() { prevented = true; } });
  assert.equal(prevented, true);
  assert.match(controls['#feedback'].textContent, /^Correct/);
  controls['#scenario'].change();
  assert.equal(radios.some(r => r.checked), false);
  assert.equal(controls['#feedback'].textContent, '');
});
