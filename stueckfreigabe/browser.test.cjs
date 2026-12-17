const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
test('Browser-Einstieg lädt Beispiel, prüft Änderungen und setzt zurück', () => {
  const elements = Object.fromEntries(['input','result','run','reset'].map(id => [id,{}]));
  const context = vm.createContext({document:{getElementById:id => elements[id]}});
  vm.runInContext(fs.readFileSync(__dirname+'/pruefung.js','utf8'),context);
  const html = fs.readFileSync(__dirname+'/index.html','utf8');
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert.equal(scripts.length,1);
  vm.runInContext(scripts[0][1],context);
  assert.equal(JSON.parse(elements.result.textContent).amountCents,1900);
  elements.input.value = '{'; elements.run.onclick();
  assert.match(elements.result.textContent,/Prüfung gestoppt/);
  elements.reset.onclick();
  assert.equal(JSON.parse(elements.result.textContent).approvedQty,95);
});
