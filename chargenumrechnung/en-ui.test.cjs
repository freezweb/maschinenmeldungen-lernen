const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {review} = require('./pruefung.js');
const ui = fs.readFileSync(path.join(__dirname, 'ui-en.js'), 'utf8');
const page = fs.readFileSync(path.join(__dirname, 'en.html'), 'utf8');
function setup() {
  const elements = Object.fromEntries(['scenario','pieces','factors','check','result'].map(id =>
    [id, {value:'',textContent:'',events:{},addEventListener(type, cb){this.events[type]=cb;}}]));
  elements.scenario.value = 'normal'; elements.pieces.value = '40';
  vm.runInNewContext(ui, {document:{getElementById:id => elements[id]}, ChargenUmrechnung:{review}});
  return elements;
}
test('English page loads the shared calculation and English interface', () => {
  assert.match(page, /<html lang="en">/);
  for (const file of ['pruefung.js','ui-en.js','README.en.md','index.html']) {
    assert.ok(page.includes('"' + file + '"'));
    assert.ok(fs.existsSync(path.join(__dirname,file)));
  }
});
test('calculates the approved lot factor and clears stale results', () => {
  const e = setup(); assert.match(e.result.textContent, /10 kg for CH-A/);
  e.pieces.value = '5'; e.pieces.events.input(); assert.match(e.result.textContent,/Check again/);
  e.check.events.click(); assert.match(e.result.textContent,/1.25 kg/);
});
test('other, draft and conflicting factors stay open', () => {
  const e = setup();
  for (const [scenario, result] of [['other',/No approved factor/],['draft',/No approved factor/],['conflict',/Conflicting factors/]]) {
    e.scenario.value = scenario; e.scenario.events.change(); assert.match(e.result.textContent,result);
  }
});
test('invalid quantities cannot produce a calculation', () => {
  const e = setup();
  for (const v of ['','-1','1.5','1000001']) {
    e.pieces.value=v; e.check.events.click(); assert.match(e.result.textContent,/Invalid piece count/);
  }
});

test('English inquiry preserves the verified attribution parameters', () => {
  const match = page.match(/href="([^"]*projektanfrage[^"]*)"/);
  assert.ok(match);
  const u = new URL(match[1].replaceAll('&amp;', '&'));
  assert.equal(u.origin + u.pathname, 'https://anesda-nord.de/projektanfrage');
  assert.equal(u.searchParams.get('thema'), 'software');
  assert.equal(u.searchParams.get('lang'), 'en');
  assert.equal(u.searchParams.get('utm_source'), 'chargenumrechnung-lernhilfe');
  assert.equal(u.searchParams.get('utm_medium'), 'lernwerkzeug');
  assert.equal(u.searchParams.get('utm_campaign'), 'charge-stueck-gewicht');
});
