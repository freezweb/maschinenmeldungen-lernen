'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const cp = require('node:child_process');
const {pruefen} = require('./pruefung.cjs');
test('Browserdatei stimmt mit Quellen überein', () => {
  cp.execFileSync(process.execPath, [__dirname + '/build-browser.cjs', '--check']);
});
test('Browser prüft lokal, behandelt Fehler und setzt zurück', () => {
  const html = fs.readFileSync(__dirname + '/index.html', 'utf8');
  const elements = Object.fromEntries(['input','result','check','reset'].map(id => [id, {
    value:'', textContent:'', handlers:{}, addEventListener(event, fn) { this.handlers[event] = fn; }
  }]));
  vm.runInNewContext(html.match(/<script>([\s\S]*?)<\/script>/)[1], {
    document:{getElementById:id => elements[id]}, TextEncoder
  });
  elements.reset.handlers.click();
  const input = JSON.parse(elements.input.value);
  elements.check.handlers.click();
  assert.deepEqual(JSON.parse(elements.result.textContent), pruefen(input));
  elements.input.value = '{'; elements.check.handlers.click();
  assert.match(elements.result.textContent, /Ungültige/);
  elements.reset.handlers.click();
  assert.deepEqual(JSON.parse(elements.input.value), input);
  assert.match(html, /connect-src 'none'/);
});
