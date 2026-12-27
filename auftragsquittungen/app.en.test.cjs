const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function page() {
  const elements = Object.fromEntries(['input','status','results','scenario','scenario-help','evaluate','reset'].map(id => [id, {
    value: '', textContent: '', children: [], events: {},
    addEventListener(name, fn) { this.events[name] = fn; },
    replaceChildren() { this.children = []; },
    append(...children) { this.children.push(...children); }
  }]));
  const document = {
    getElementById: id => elements[id],
    createElement: tag => ({ tag, textContent: '', children: [], append(...children) { this.children.push(...children); } })
  };
  const context = vm.createContext({ document });
  for (const file of ['check.js','demo-data.js','app.en.js'])
    vm.runInContext(fs.readFileSync(path.join(__dirname, file), 'utf8'), context, { filename: file });
  return elements;
}

test('all English scenarios use the shared checker', () => {
  const p = page();
  assert.match(p.status.textContent, /receipts checked/);
  assert.ok(p.results.children.some(x => x.children[0].textContent.includes('Duplicate')));
  for (const [scenario, expected] of [['lost','Duplicate'],['conflict','ID conflict'],['gap','Check sequence']]) {
    p.scenario.value = scenario;
    p.scenario.events.change();
    assert.ok(p.results.children.some(x => x.children[0].textContent.includes(expected)));
  }
});

test('invalid input clears results and reports English errors', () => {
  const p = page();
  p.input.value = '{';
  p.input.events.input();
  assert.equal(p.results.children.length, 0);
  p.evaluate.events.click();
  assert.match(p.status.textContent, /Invalid JSON syntax/);
  p.input.value = JSON.stringify({orders: [{order: 'bad', revision: 1}], receipts: []});
  p.evaluate.events.click();
  assert.match(p.status.textContent, /Invalid order revision/);
  p.input.value = 'x'.repeat(200001);
  p.evaluate.events.click();
  assert.match(p.status.textContent, /Input is too large/);
});

test('English page uses local assets and does not submit data', () => {
  const html = fs.readFileSync(path.join(__dirname, 'index.en.html'), 'utf8');
  assert.match(html, /<html lang="en">/);
  assert.match(html, /src="check\.js"/);
  assert.match(html, /src="app\.en\.js"/);
  assert.doesNotMatch(html, /<form|<script[^>]+https?:/i);
});
