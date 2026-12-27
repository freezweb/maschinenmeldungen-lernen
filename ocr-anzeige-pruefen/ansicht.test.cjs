const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
test('Ansicht rendert Beispieldaten und behandelt fehlerhafte Eingaben', () => {
  class Element {
    constructor() { this.children = []; this.events = {}; this.value = ''; this.textContent = ''; }
    replaceChildren() { this.children = []; }
    append(x) { this.children.push(x); }
    addEventListener(name, fn) { this.events[name] = fn; }
  }
  const elements = Object.fromEntries(['data','results','status','sample','check'].map(k => [k,new Element()]));
  const document = { getElementById: k => elements[k], createElement: () => new Element() };
  const ctx = vm.createContext({document, OcrPruefung: require('./pruefung.js')});
  vm.runInContext(fs.readFileSync(__dirname + '/ansicht.js','utf8'), ctx);
  assert.equal(elements.results.children.length, 12);
  assert.match(elements.status.textContent, /12 Zeilen/);
  elements.data.value = '<script>alert(1)</script>';
  elements.check.events.click();
  assert.equal(elements.results.children.length, 0);
  assert.match(elements.status.textContent, /Kopfzeile/);
  elements.sample.events.click();
  assert.equal(elements.results.children.length, 12);
});
