const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
test('page handlers check, invalidate and reset without network APIs', () => {
  const html = fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
  const core = fs.readFileSync(path.join(__dirname,'pruefung.js'),'utf8');
  const initial = html.match(/<textarea[^>]*>([\s\S]*?)<\/textarea>/)[1];
  const script = html.match(/<script>\s*([\s\S]*?)<\/script>/)[1];
  const elements = Object.fromEntries(['input','result','check','reset'].map(id => [id, {
    value:id==='input'?initial:'', textContent:'', handlers:{},
    addEventListener(type, fn){ this.handlers[type]=fn; }
  }]));
  const context = vm.createContext({document:{getElementById:id=>elements[id]}});
  vm.runInContext(core,context); vm.runInContext(script,context);
  elements.check.handlers.click();
  assert.match(elements.result.textContent,/B_VOR_A/);
  assert.match(elements.result.textContent,/REIHENFOLGE_OFFEN/);
  assert.match(elements.result.textContent,/OFFSET_UNBEKANNT/);
  elements.input.value = '{'; elements.input.handlers.input();
  assert.match(elements.result.textContent,/geändert/);
  elements.check.handlers.click(); assert.match(elements.result.textContent,/fehlgeschlagen/);
  elements.reset.handlers.click(); assert.equal(elements.input.value,initial);
});
