const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

function setup() {
  const elements = {};
  function element() {
    return {
      value: '', disabled: false, textContent: '', handlers: {},
      addEventListener(name, fn) { this.handlers[name] = fn; },
      replaceChildren() {}, append() {},
    };
  }
  const document = {
    getElementById(id) { return elements[id] ||= element(); },
    createElement() { return element(); },
  };
  const stage = process.env.SCHICHTZEIT_STAGE || __dirname;
  const core = require(path.join(stage, 'core.js'));
  const csv = require(path.join(stage, 'csv.js'));
  const ui = fs.readFileSync(path.join(stage, 'ui.js'), 'utf8');
  vm.runInNewContext(ui, { document, Schichtzeit: core, SchichtzeitCSV: csv, TextDecoder });
  return elements;
}
function pendingFile() {
  let resolve, reject;
  const promise = new Promise((a, b) => { resolve = a; reject = b; });
  return {
    file: { size: 30, arrayBuffer() { return promise; } },
    finish(text) { resolve(new TextEncoder().encode(text).buffer); },
    fail() { reject(new Error('read failed')); },
  };
}
function start(e, f) {
  return e['csv-file'].handlers.change({ target: { files: [f.file], value: 'demo.csv' } });
}
test('editing while a file is pending keeps the edited input', async () => {
  const e = setup(), f = pendingFile(), done = start(e, f);
  assert.equal(e.save.disabled, true);
  e.input.value = '[{"local_time":"2026-01-01T10:00:00"}]';
  e.input.handlers.input();
  f.finish('local_time\n2026-01-01T11:00:00');
  await done;
  assert.match(e.input.value, /10:00:00/);
  assert.equal(e.save.disabled, true);
});
test('a later file selection wins even if the earlier read finishes last', async () => {
  const e = setup(), a = pendingFile(), b = pendingFile();
  const first = start(e, a), second = start(e, b);
  b.finish('local_time\n2026-01-01T12:00:00');
  await second;
  a.finish('local_time\n2026-01-01T11:00:00');
  await first;
  assert.match(e.input.value, /12:00:00/);
  assert.equal(e.save.disabled, false);
});
test('a superseded failure does not invalidate a newer check', async () => {
  const e = setup(), f = pendingFile(), done = start(e, f);
  e.reset.handlers.click();
  const value = e.input.value;
  f.fail();
  await done;
  assert.equal(e.input.value, value);
  assert.equal(e.save.disabled, false);
});
