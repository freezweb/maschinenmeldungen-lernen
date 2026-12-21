'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { check } = require('./pruefung.cjs');
const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8');
function browser() {
  const nodes = new Map();
  class Element {
    constructor() { this.children = []; this.events = {}; this.value = ''; this.textContent = ''; }
    replaceChildren() { this.children = []; }
    append(...children) { this.children.push(...children); }
    addEventListener(event, handler) { this.events[event] = handler; }
  }
  const document = {
    getElementById(id) { if (!nodes.has(id)) nodes.set(id, new Element()); return nodes.get(id); },
    createElement() { return new Element(); }
  };
  const context = vm.createContext({ document });
  for (const file of ['check.js', 'demo-data.js', 'app.js']) vm.runInContext(read(file), context, { filename: file });
  return { context, node: id => document.getElementById(id) };
}
test('Browser und CLI werten dieselben Beispiele und Fehlerfälle aus', () => {
  const { context } = browser();
  const demo = JSON.parse(read('demo.json'));
  const cases = [demo, { orders: [], receipts: [null, {}, {id:'X',order:'A',revision:1,stage:'received'}] }];
  for (const data of cases) {
    assert.equal(JSON.stringify(context.OrderReceipts.check(data.orders, data.receipts)),
      JSON.stringify(check(data.orders, data.receipts)));
  }
});
test('Beispiel zeigt Empfang, Duplikat und übersprungene Stufe', () => {
  const { node } = browser();
  assert.equal(node('results').children.length, 6);
  const labels = node('results').children.map(item => item.children[0].textContent);
  assert.ok(labels.some(label => label.includes('Wiederholung')));
  assert.ok(labels.some(label => label.includes('Reihenfolge prüfen')));
});
test('Ungültiges JSON und Größenlimit werden sichtbar abgefangen', () => {
  const { node } = browser();
  for (const value of ['{', 'x'.repeat(200001), 'null']) {
    node('input').value = value;
    node('evaluate').events.click();
    assert.match(node('status').textContent, /Keine Auswertung/);
    assert.equal(node('results').children.length, 0);
  }
  node('reset').events.click();
  assert.equal(node('results').children.length, 6);
});
test('Statische Seite lädt nur lokale Skripte und nutzt Textausgabe', () => {
  const html = read('index.html');
  for (const file of ['check.js', 'demo-data.js', 'app.js', 'style.css']) assert.ok(html.includes('"' + file + '"'));
  assert.doesNotMatch(html, /<script[^>]+src="https?:/);
  assert.doesNotMatch(read('app.js'), /innerHTML|fetch\(|XMLHttpRequest|localStorage/);
});
test('Alle Fehlerfälle lassen sich auswählen und zurücksetzen', () => {
  const { node } = browser();
  for (const [scenario, expected] of [['lost','Wiederholung'],['conflict','ID-Konflikt'],['gap','Reihenfolge prüfen']]) {
    node('scenario').value = scenario;
    node('scenario').events.change();
    assert.ok(node('results').children.some(item => item.children[0].textContent.includes(expected)));
    assert.ok(node('scenario-help').textContent.length > 0);
    node('input').value = '{';
    node('reset').events.click();
    assert.equal(node('results').children.length, 4);
  }
});
test('Geänderte Eingaben verwerfen veraltete Ergebnisse', () => {
  const { node } = browser();
  node('input').value = '{';
  node('input').events.input();
  assert.equal(node('results').children.length, 0);
  assert.match(node('status').textContent, /erneut auswerten/);
});
