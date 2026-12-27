const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync(require('node:path').join(__dirname, 'index.html'), 'utf8');
const code = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const expected = { timeout: 'pending', matched: 'confirm', conflict: 'review', unavailable: 'pending', absent: 'retry' };
for (const [scenario, correct] of Object.entries(expected)) {
  for (const choice of ['pending', 'confirm', 'review', 'retry']) {
    test(`${scenario}: ${choice}`, () => {
      const el = { '#scenario': { value: scenario }, '#feedback': {}, '#observation': {}, '#exercise': {hidden:true},
        '#check': { addEventListener(name, fn) { this[name] = fn; } } };
      el['#scenario'].addEventListener = function(name, fn) { this[name] = fn; };
      const radios = [{value:choice, checked:true}];
      const document = { querySelector(s) { return s.includes(':checked') ? radios.find(r => r.checked) : el[s]; }, querySelectorAll() { return radios; } };
      vm.runInNewContext(code, {document});
      assert.equal(el['#exercise'].hidden, false);
      assert.ok(el['#observation'].textContent.length > 10);
      radios[0].checked = true;
      let prevented = false;
      el['#check'].submit({preventDefault(){prevented=true;}});
      assert.equal(prevented, true);
      assert.equal(el['#feedback'].textContent.startsWith('Richtig.'), choice === correct);
      el['#scenario'].change();
      assert.equal(radios[0].checked, false);
      assert.equal(el['#feedback'].textContent, '');
    });
  }
}
test('all choices and scenarios are present and exercise has no network operations', () => {
  for (const scenario of Object.keys(expected)) assert.ok(html.includes(`value="${scenario}"`));
  for (const choice of ['pending','confirm','review','retry']) assert.ok(html.includes(`value="${choice}"`));
  assert.doesNotMatch(code, /\b(fetch|XMLHttpRequest|sendBeacon|WebSocket)\b/);
});
