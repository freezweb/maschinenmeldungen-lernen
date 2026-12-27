const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync(require('node:path').join(__dirname, 'index.html'), 'utf8');
const code = html.match(/<script id="copy-ui">([\s\S]*?)<\/script>/)[1];

function setup(writeText) {
  const events = {}, elements = {};
  for (const id of ['copy-result','copy-status','result','check','reset','flow','coverage','identity','receipt','repeat'])
    elements[id] = {value:'', disabled:true, textContent:'', focused:false, selected:false,
      addEventListener:(type, fn) => {events[id + ':' + type] = fn;},
      focus(){this.focused = true;}, select(){this.selected = true;}};
  vm.runInNewContext(code, {document:{getElementById:id => elements[id]}, navigator:{clipboard:{writeText}}});
  return {events, elements};
}

test('copies only a generated worksheet on explicit click', async () => {
  const copied = [], s = setup(async text => copied.push(text));
  await s.events['copy-result:click'](); assert.deepEqual(copied, []);
  s.elements.result.value = 'Vorgang: Chargenrückmeldung';
  s.events['check:click'](); assert.equal(s.elements['copy-result'].disabled, false);
  await s.events['copy-result:click']();
  assert.deepEqual(copied, ['Vorgang: Chargenrückmeldung']);
  assert.match(s.elements['copy-status'].textContent, /Kopiert/);
  s.events['flow:change'](); assert.equal(s.elements['copy-result'].disabled, true);
  assert.equal(s.elements['copy-status'].textContent, '');
  s.events['reset:click'](); assert.equal(s.elements['copy-result'].disabled, true);
});

test('clipboard denial selects the text for manual copying', async () => {
  const s = setup(async () => {throw Error('denied');});
  s.elements.result.value = 'Prüfung';
  await s.events['copy-result:click']();
  assert.equal(s.elements.result.focused, true);
  assert.equal(s.elements.result.selected, true);
  assert.match(s.elements['copy-status'].textContent, /manuell/);
});
