const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
test('Schrittfolge und Reset zeigen keine falsche B-Zuordnung', () => {
  const nodes = Object.fromEntries(['next','reset','message','a','b','history'].map(id =>
    [id, { textContent: '', disabled: false, addEventListener(type, fn) { this[type] = fn; } }]));
  const context = vm.createContext({ document: { getElementById: id => nodes[id] } });
  vm.runInContext(fs.readFileSync(__dirname + '/core.js', 'utf8'), context);
  vm.runInContext(fs.readFileSync(__dirname + '/ui.js', 'utf8'), context);
  nodes.next.click(); nodes.next.click(); nodes.next.click();
  assert.match(nodes.a.textContent, /^12 /); assert.match(nodes.b.textContent, /^20 /);
  nodes.next.click(); assert.match(nodes.message.textContent, /unklar/);
  nodes.next.click(); assert.equal(nodes.next.disabled, true);
  nodes.reset.click(); assert.equal(nodes.next.disabled, false); assert.equal(nodes.a.textContent, '–');
});
