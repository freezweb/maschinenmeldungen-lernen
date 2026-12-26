const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
test('controls render stale, timeout, recovery and reset locally', () => {
  const elements = {};
  const document = { getElementById(id) { return elements[id] ||= { value: id === 'value' ? '42' : '', textContent:'' }; } };
  const context = vm.createContext({ document });
  for (const file of ['core.js', 'ui.js'])
    vm.runInContext(fs.readFileSync(path.join(__dirname, file), 'utf8'), context, {timeout:1000});
  assert.match(elements.pointB.textContent, /nicht verwendbar/);
  elements.timeoutB.onclick();
  assert.match(elements.pointB.textContent, /timeout/);
  elements.goodB.onclick();
  assert.match(elements.pointB.textContent, /· verwendbar/);
  elements.advance.onclick();
  elements.advance.onclick();
  assert.match(elements.pointB.textContent, /nicht verwendbar/);
  elements.reset.onclick();
  assert.equal(elements.clock.textContent, '3000');
});
