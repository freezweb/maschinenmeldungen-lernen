'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { spawnSync } = require('node:child_process');
const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8');

function mount() {
  const elements = new Map();
  class Element {
    constructor() { this.value = ''; this.hidden = true; this.children = []; this.events = {}; this.textContent = ''; }
    replaceChildren() { this.children = []; this.value = ''; }
    append(child) { this.children.push(child); if (!this.value) this.value = child.value || ''; }
    addEventListener(name, fn) { this.events[name] = fn; }
    fire(name) { this.events[name](); }
  }
  const document = {
    getElementById(id) { if (!elements.has(id)) elements.set(id, new Element()); return elements.get(id); },
    createElement() { return new Element(); }
  };
  document.getElementById('direction').value = 'vorwaerts';
  const script = read('index.html').match(/<script>([\s\S]*?)<\/script>/)[1];
  vm.runInNewContext(script, { document, TextEncoder });
  return id => document.getElementById(id);
}
test('Browserdatei entspricht den Quellen', () => {
  const result = spawnSync(process.execPath, [path.join(__dirname, 'build-browser.cjs'), '--check']);
  assert.equal(result.status, 0);
});
test('Browseransicht berechnet Vorwärts- und Rückwärtswege ohne Netzwerk', () => {
  const el = mount();
  el('lot').value = 'DEMO-ROH-A'; el('run').fire('click');
  assert.equal(el('result').hidden, false);
  assert(el('usage-list').children.some(x => x.textContent.includes('DEMO-LIEFER-02')));
  el('lot').value = 'DEMO-LIEFER-01'; el('direction').value = 'rueckwaerts'; el('run').fire('click');
  assert(el('origin-list').children.some(x => x.textContent.includes('DEMO-ROH-C')));
  assert(!el('origin-list').children.some(x => x.textContent.includes('DEMO-TEIL-02')));
  assert.equal(el('usage').hidden, true);
});
test('Änderung verwirft altes Ergebnis; ungültige Daten bleiben ohne Ergebnis', () => {
  const el = mount(); el('run').fire('click');
  el('csv').value = 'falsch'; el('csv').fire('input');
  assert.equal(el('result').hidden, true); assert.equal(el('query').hidden, true);
  el('load').fire('click'); assert.match(el('status').textContent, /abgewiesen/);
  el('reset').fire('click'); assert.equal(el('query').hidden, false);
});

test('Projektanfrage hat ausschließlich feste Kampagnenparameter', () => {
  const html = read('index.html');
  const matches = [...html.matchAll(/href="(https:\/\/anesda-nord\.de\/projektanfrage\?[^"]+)"/g)];
  assert.equal(matches.length, 1);
  const url = new URL(matches[0][1].replaceAll('&amp;', '&'));
  assert.deepEqual([...url.searchParams], [['thema','software'], ['utm_source','maschinenmeldungen-lernen'], ['utm_medium','lernwerkzeug'], ['utm_campaign','chargenwege-csv-browser']]);
});
