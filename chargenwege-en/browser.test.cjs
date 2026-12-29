'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { execFileSync } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const page = read('chargenwege-en.html');
const script = page.match(/<script>([\s\S]*?)<\/script>/)[1];
const fixture = JSON.parse(read('chargen-pruefung/demo.json'));
const { analyse } = require('../chargen-pruefung/pruefung.cjs');
function element() {
  return { value: '', textContent: '', hidden: false, disabled: true, children: [], events: {},
    append(x) { this.children.push(x); }, replaceChildren() { this.children = []; },
    addEventListener(name, fn) { this.events[name] = fn; } };
}
function browser() {
  const ids = ['charge','richtung','ergebnis','status','fehler','herkunft','verwendung',
    'herkunft-bereich','verwendung-bereich','abfrage','anzeigen','zuruecksetzen'];
  const elements = Object.fromEntries(ids.map(id => [id, element()]));
  const context = vm.createContext({ document: { getElementById: id => elements[id], createElement: element } });
  vm.runInContext(script, context, { timeout: 1000 });
  return { elements, context, click: id => elements[id].events.click() };
}
test('English page is self-contained and generated reproducibly', () => {
  execFileSync(process.execPath, ['chargenwege-en/build.cjs', '--check'], { cwd: root });
  assert.match(page, /<html lang="en">/);
  assert.match(page, /href="chargenwege.html" lang="de"/);
  assert.ok(!/<script\b[^>]*\bsrc=|<iframe\b|<form\b/.test(page));
  assert.ok(!/\b(fetch|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|indexedDB)\b|innerHTML|require\(/.test(script));
});
test('every lot and direction matches the same declared relationship engine', () => {
  const { elements: e, click } = browser();
  for (const row of fixture.chargen) for (const direction of ['vorwaerts','rueckwaerts','beide']) {
    e.charge.value = row.id; e.richtung.value = direction; click('anzeigen');
    const expected = analyse(fixture, row.id, direction);
    for (const [id, rows] of [['herkunft',expected.bekannte_herkunft],['verwendung',expected.bekannte_verwendung]]) {
      if (rows && rows.length === 0) {
        assert.match(e[id].children[0].textContent, /No relationship is recorded/);
      } else {
        assert.deepEqual(e[id].children.map(x => x.textContent.split(' · ')[0]), (rows || []).map(x => x.id));
      }
    }
    assert.equal(e['herkunft-bereich'].hidden, !expected.bekannte_herkunft);
    assert.equal(e['verwendung-bereich'].hidden, !expected.bekannte_verwendung);
    assert.equal(e.ergebnis.hidden, false);
    assert.match(e.status.textContent, /Completeness has not been proven/);
  }
});
test('unknown relations, stale results and invalid selections stay explicit', () => {
  const { elements: e, click } = browser();
  e.charge.value = 'DEMO-OHNE-VERKNUEPFUNG'; e.richtung.value = 'beide'; click('anzeigen');
  assert.match(e.herkunft.children[0].textContent, /No relationship is recorded/);
  e.charge.events.change(); assert.equal(e.ergebnis.hidden, true);
  e.charge.value = 'UNKNOWN'; click('anzeigen');
  assert.equal(e.fehler.hidden, false); assert.equal(e.ergebnis.hidden, true);
  click('zuruecksetzen'); assert.equal(e.charge.value, 'DEMO-ROH-A');
});
test('inquiry identifies the learning source and German form', () => {
  assert.match(page, /inquiry form in German/);
  assert.match(page, /utm_source=maschinenmeldungen-lernen&amp;utm_medium=lernwerkzeug&amp;utm_campaign=chargenwege-english/);
});
