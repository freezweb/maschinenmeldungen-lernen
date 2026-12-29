const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { execFileSync } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const html = read('chargenwege.html');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const sample = JSON.parse(read('chargen-pruefung/demo.json'));
const cli = require('../chargen-pruefung/pruefung.cjs');
function node() {
  return { value: '', textContent: '', hidden: false, disabled: true, children: [], events: {},
    append(child) { this.children.push(child); },
    replaceChildren() { this.children = []; },
    addEventListener(event, fn) { this.events[event] = fn; } };
}
function browser() {
  const ids = ['charge','richtung','ergebnis','status','fehler','herkunft','verwendung','herkunft-bereich','verwendung-bereich','abfrage','anzeigen','zuruecksetzen'];
  const elements = Object.fromEntries(ids.map(id => [id, node()]));
  const context = { document: { getElementById: id => elements[id], createElement: node } };
  vm.createContext(context); vm.runInContext(script, context, { timeout: 1000 });
  return { context, elements, click: id => elements[id].events.click() };
}
test('standalone embeds the exact pure engine and has no external assets, imports or persistence', () => {
  const pure = read('chargen-pruefung/pruefung.cjs').split('\nmodule.exports =')[0];
  assert.ok(script.startsWith(pure));
  assert.equal((html.match(/<script>/g) || []).length, 1);
  assert.ok(!/<(?:script|iframe)\b[^>]*\bsrc=|<link\b[^>]*\bhref=|type="file"|<form\b/.test(html));
  assert.ok(!/\b(fetch|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|indexedDB)\b|innerHTML|require\(/.test(script));
});
test('browser engine matches CLI engine for all ten nodes and all three directions', () => {
  const { context } = browser();
  context.input = JSON.stringify(sample);
  for (const row of sample.chargen) for (const direction of ['vorwaerts','rueckwaerts','beide']) {
    context.query = row.id; context.direction = direction;
    const answer = JSON.parse(vm.runInContext('JSON.stringify(analyse(JSON.parse(input),query,direction))', context));
    assert.deepEqual(answer, cli.analyse(sample, row.id, direction));
  }
});
test('forward delivery paths and reverse ancestry keep the sibling branch separate', () => {
  const { elements: e, click } = browser();
  click('anzeigen'); assert.equal(e.verwendung.children.length, 6);
  assert.ok(e.verwendung.children.some(n => n.textContent.startsWith('DEMO-LIEFER-02')));
  assert.equal(e['herkunft-bereich'].hidden, true);
  e.charge.value = 'DEMO-LIEFER-01'; e.richtung.value = 'rueckwaerts'; click('anzeigen');
  assert.equal(e.herkunft.children.length, 6);
  assert.ok(e.herkunft.children.some(n => n.textContent.startsWith('DEMO-ROH-C')));
  assert.ok(!e.herkunft.children.some(n => /DEMO-TEIL-02|DEMO-LIEFER-02/.test(n.textContent)));
  assert.equal(e['verwendung-bereich'].hidden, true);
});
test('selection change discards stale results; reset restores default without reusing results', () => {
  const { elements: e, click } = browser(); click('anzeigen');
  e.charge.value = 'DEMO-ROH-C'; e.charge.events.change();
  assert.equal(e.ergebnis.hidden, true); assert.equal(e.verwendung.children.length, 0);
  click('anzeigen'); assert.equal(e.verwendung.children.length, 2);
  e.richtung.value = 'beide'; e.richtung.events.change(); assert.equal(e.ergebnis.hidden, true);
  click('zuruecksetzen'); assert.equal(e.charge.value, 'DEMO-ROH-A');
  assert.equal(e.richtung.value, 'vorwaerts'); assert.equal(e.ergebnis.hidden, true);
});
test('missing relationships are described as missing evidence, not clearance', () => {
  const { elements: e, click } = browser();
  e.charge.value = 'DEMO-OHNE-VERKNUEPFUNG'; e.richtung.value = 'beide'; click('anzeigen');
  for (const id of ['herkunft','verwendung']) assert.match(e[id].children[0].textContent, /Keine Beziehung angegeben.*belegt weder/);
  assert.match(e.status.textContent, /Vollständigkeit nicht bewiesen/);
});
test('invalid selection after a valid answer yields no partial or stale result', () => {
  const { elements: e, click } = browser(); click('anzeigen');
  e.charge.value = 'UNKNOWN'; click('anzeigen');
  assert.equal(e.ergebnis.hidden, true); assert.equal(e.fehler.hidden, false);
  assert.equal(e.verwendung.children.length, 0); assert.match(e.status.textContent, /Kein Ergebnis/);
});
test('browser engine rejects invalid graph even outside the queried branch', () => {
  const { context } = browser(); const bad = structuredClone(sample);
  bad.vorgaenge.push({ id: 'DEMO-V99', art: 'verarbeiten', eingang: ['DEMO-OHNE-VERKNUEPFUNG'], ausgang: ['DEMO-OHNE-VERKNUEPFUNG'] });
  context.input = JSON.stringify(bad);
  assert.throws(() => vm.runInContext('analyse(JSON.parse(input),"DEMO-ROH-A","vorwaerts")', context), /zyklus_in_verknuepfungen/);
});
test('rebuilding the distributed browser page is reproducible', () => {
  execFileSync(process.execPath, ['tools/build-lot-browser.cjs'], { cwd: root });
  assert.equal(read('chargenwege.html'), html);
});

test('voluntary project inquiry retains exact source and campaign', () => {
  const links = [...html.matchAll(/href="(https:\/\/anesda-nord\.de\/projektanfrage\?[^"]+)"/g)];
  assert.equal(links.length, 1);
  const url = new URL(links[0][1].replaceAll('&amp;', '&'));
  assert.deepEqual([...url.searchParams], [
    ['thema','software'], ['beispiel','charge'], ['utm_source','maschinenmeldungen-lernen'],
    ['utm_medium','lernwerkzeug'], ['utm_campaign','chargenwege-browser']
  ]);
});
