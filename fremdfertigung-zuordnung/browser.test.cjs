'use strict'
const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const path = require('node:path')
test('generated browser view renders and responds to selection', () => {
  const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8')
  const script = html.match(/<script>([\s\S]*?)<\/script>/)[1]
  class Element {
    constructor () { this.children = []; this.events = {}; this.value = ''; this.textContent = '' }
    append (child) { this.children.push(child) }
    replaceChildren () { this.children = [] }
    addEventListener (name, fn) { this.events[name] = fn }
  }
  const elements = Object.fromEntries(['lot', 'direction', 'known', 'possible', 'warnings', 'summary', 'target', 'path', 'export','editor','editor-status','apply-editor','reset-editor'].map(x => [x, new Element()]))
  elements.direction.value = 'rueckwaerts'
  const document = { getElementById: id => elements[id], createElement: () => new Element() }
  vm.runInNewContext(script, { document })
  assert.equal(elements.lot.value, 'DEMO-HART-B')
  assert.ok(elements.possible.children.some(x => x.textContent === 'DEMO-ROH-A'))
  assert.ok(elements.path.children.some(x => x.textContent.includes('möglich, offener Eingang 6 kg')))
  elements.lot.value = 'DEMO-HART-A'; elements.direction.value = 'vorwaerts'
  elements.lot.events.change()
  assert.ok(elements.known.children.some(x => x.textContent === 'DEMO-LIEFERUNG'))
  assert.match(elements.summary.textContent, /nicht belegt/)
})

test('export preserves uncertainty and does not upload', () => {
  const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8')
  assert.match(html, /möglich, offener Eingang/);
  assert.match(html, /Vollständigkeit: nicht belegt/);
  assert.match(html, /URL.revokeObjectURL/);
  assert.doesNotMatch(html, /\bfetch\s*\(/);
})

test('download contains the selected uncertain path and releases its object URL', async () => {
  const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
  const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  class Element {
    constructor () { this.children = []; this.events = {}; this.value = ''; }
    append (child) { this.children.push(child); }
    replaceChildren () { this.children = []; }
    addEventListener (name, fn) { this.events[name] = fn; }
    click () { this.clicked = true; }
  }
  const elements = Object.fromEntries(['lot','direction','known','possible','warnings','summary','target','path','export','editor','editor-status','apply-editor','reset-editor'].map(x => [x,new Element()]));
  elements.direction.value = 'rueckwaerts';
  let blob, anchor, revoked;
  const document = { getElementById: id => elements[id], createElement: tag => {
    const el = new Element(); if (tag === 'a') anchor = el; return el;
  }};
  const URL = { createObjectURL: b => { blob = b; return 'blob:example'; }, revokeObjectURL: u => { revoked = u; } };
  vm.runInNewContext(script, { document, URL, Blob });
  elements.lot.value = 'DEMO-HART-B'; elements.target.value = 'DEMO-ROH-A';
  elements.export.events.click();
  const text = await blob.text();
  assert.match(text, /Status: moeglich/);
  assert.match(text, /möglich, offener Eingang 6 kg/);
  assert.match(text, /Vollständigkeit: nicht belegt/);
  assert.equal(anchor.download, 'chargenweg-beispiel.txt');
  assert.ok(anchor.clicked); assert.equal(revoked, 'blob:example');
});

test('upstream proposals are labelled open and linked', () => {
  const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
  for (const n of [72180, 72181, 72182, 72183]) assert.ok(html.includes('https://github.com/frappe/erpnext/pull/' + n));
  assert.ok(html.includes('offen und nicht zusammengeführt'));
});
