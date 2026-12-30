'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

function setup() {
  class Element {
    constructor() { this.children = []; this.style = {}; this.value = ''; this.textContent = ''; this.events = {}; }
    replaceChildren() { this.children = []; }
    append(child) { this.children.push(child); }
    addEventListener(name, fn) { this.events[name] = fn; }
  }
  const elements = Object.fromEntries(['input','results','error','check','reset'].map(k => [k, new Element()]));
  const document = {getElementById: k => elements[k], createElement: () => new Element()};
  const context = vm.createContext({document});
  for (const file of ['quality-trace.js','quality-trace-ui.js'])
    vm.runInContext(fs.readFileSync(path.join(__dirname, file), 'utf8'), context, {filename:file});
  return elements;
}
test('example shows exact, incomplete and missing links', () => {
  const e = setup();
  assert.equal(e.results.children.length, 3);
  assert.equal(e.results.children[0].children[1].textContent, 'Zur Prüfung zugeordnet');
  assert.match(e.results.children[0].children[2].textContent, /QI-002/);
  assert.equal(e.results.children[1].children[1].textContent, 'Referenz unvollständig');
  assert.equal(e.results.children[2].children[1].textContent, 'Kein exakter Verweis');
});
test('invalid input clears prior results; reset restores example', () => {
  const e = setup(); e.input.value = '{'; e.check.events.click();
  assert.equal(e.results.children.length, 0); assert.match(e.error.textContent, /Ungültiges JSON/);
  e.reset.events.click(); assert.equal(e.results.children.length, 3);
});
test('markup is rendered as text and large input is rejected', () => {
  const e = setup();
  e.input.value = JSON.stringify({movements:[{name:'<img src=x>'}], inspections:[]});
  e.check.events.click();
  assert.equal(e.results.children[0].children[0].textContent, '<img src=x>');
  e.input.value = JSON.stringify({movements:Array(1000).fill({}), inspections:Array(101).fill({})});
  e.check.events.click(); assert.match(e.error.textContent, /100.000/);
});
