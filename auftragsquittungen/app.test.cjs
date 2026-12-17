const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
test('Browserformular prüft lokal, invalidiert und setzt zurück', () => {
  class Element {
    constructor() { this.value=''; this.textContent=''; this.children=[]; this.events={}; this.hidden=true; }
    addEventListener(name,fn) { this.events[name]=fn; }
    append(child) { this.children.push(child); }
    replaceChildren() { this.children=[]; }
    fire(name) { this.events[name]({preventDefault(){}}); }
  }
  const elements=Object.fromEntries(['check-form','input','status','rows','results'].map(k=>[k,new Element()]));
  const document={getElementById:k=>elements[k],createElement:()=>new Element()};
  const context=vm.createContext({document});
  vm.runInContext(fs.readFileSync(__dirname+'/check.js','utf8'),context);
  vm.runInContext(fs.readFileSync(__dirname+'/app.js','utf8'),context);
  elements['check-form'].fire('submit');
  assert.equal(elements.rows.children.length,6);
  assert.equal(elements.results.hidden,false);
  elements.input.value='{'; elements.input.fire('input');
  assert.equal(elements.results.hidden,true);
  elements['check-form'].fire('submit');
  assert.match(elements.status.textContent,/nicht geprüft/);
  elements['check-form'].fire('reset');
  assert.equal(JSON.parse(elements.input.value).receipts.length,6);
  assert.equal(elements.results.hidden,true);
});
