'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync(__dirname + '/index.html', 'utf8');
const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m => m[1]);
assert.equal(scripts.length, 2);
assert.match(html, /<header id="english">/);
function page(hash) {
  const elements = new Map(), events = {};
  function element() {
    return { value: '', textContent: '', handlers: {}, children: [],
      addEventListener(name, fn) { this.handlers[name] = fn; },
      replaceChildren(...items) { this.children = items; },
      append(item) { this.children.push(item); } };
  }
  const document = { documentElement: {}, title: '',
    getElementById(id) { if (!elements.has(id)) elements.set(id, element()); return elements.get(id); },
    createElement: element, querySelectorAll: () => [] };
  const location = { hash };
  const window = { addEventListener(name, fn) { events[name] = fn; } };
  const context = vm.createContext({ document, location, window });
  for (const script of scripts) vm.runInContext(script, context, { timeout: 1000 });
  return { document, location, events, click: () => elements.get('language').handlers.click() };
}
assert.equal(page('').document.documentElement.lang, 'de');
const english = page('#english');
assert.equal(english.document.documentElement.lang, 'en');
english.click();
assert.equal(english.document.documentElement.lang, 'de');
english.location.hash = '#english';
english.events.hashchange();
assert.equal(english.document.documentElement.lang, 'en');
assert.equal(page('#other').document.documentElement.lang, 'de');
console.log('Language deep-link navigation passed.');
