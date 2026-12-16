import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

test('browser controls compare and retain the selected baseline', () => {
  class Element {
    constructor(value='') { this.value=value; this.children=[]; this.events={}; this.textContent=''; }
    addEventListener(name, fn) { this.events[name]=fn; }
    replaceChildren() { this.children=[]; }
    append(child) { this.children.push(child); }
  }
  const elements = Object.fromEntries(['colour','size','baseline','rows','changes'].map(k=>[k,new Element()]));
  elements.colour.value='rot'; elements.size.value='L';
  const document = { getElementById: id=>elements[id], createElement: ()=>new Element() };
  const html = readFileSync(new URL('./index.html',import.meta.url),'utf8');
  const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  vm.runInNewContext(script,{document});
  assert.equal(elements.rows.children.length,3);
  assert.match(elements.changes.textContent,/Geändert/);
  elements.baseline.events.click();
  assert.equal(elements.changes.textContent,'Keine Änderungen.');
  elements.colour.value='blau'; elements.size.value='S'; elements.size.events.change();
  assert.equal(elements.rows.children.length,2);
  assert.match(elements.changes.textContent,/Entfernt/);
  assert.match(elements.changes.textContent,/Abdeckung blau/);
});
