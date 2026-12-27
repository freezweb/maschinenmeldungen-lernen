const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

test('generated page handles scans and rejects duplicates offline', () => {
  const html = fs.readFileSync(require('node:path').join(__dirname, 'batch-label-lab.html'), 'utf8');
  const elements = new Map();
  const document = { getElementById(id) {
    if (!elements.has(id)) elements.set(id, { value: '', textContent: '', handlers: {},
      addEventListener(type, fn) { this.handlers[type] = fn; }, focus() {} });
    return elements.get(id);
  }};
  const context = vm.createContext({ document });
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert.equal(scripts.length, 2);
  for (const script of scripts) vm.runInContext(script[1], context);
  const el = id => document.getElementById(id);
  function scan(id) {
    el('labelId').value = id; el('labelId').handlers.input();
    el('scan').handlers.submit({ preventDefault() {} });
  }
  scan('A01'); scan('A02'); scan('B01');
  assert.match(el('totals').textContent, /LOT-A: 100\/100/);
  scan('A01');
  assert.equal(el('status').textContent, 'Label already scanned');
  assert.match(el('totals').textContent, /LOT-A: 100\/100/);
});
