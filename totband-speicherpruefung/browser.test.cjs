const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
test('HTML rendert die Beispielreihe und reagiert auf Einstellungen', () => {
  const html = fs.readFileSync(__dirname + '/index.html','utf8');
  const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  const el = (value='') => ({value, children:[], handlers:{}, textContent:'',
    replaceChildren(){this.children=[]}, append(x){this.children.push(x)},
    addEventListener(k,f){this.handlers[k]=f}});
  const elements = {band:el('1'),interval:el('3'),rows:el(),summary:el()};
  const document = {getElementById:id=>elements[id],createElement:()=>el()};
  vm.runInNewContext(script,{document});
  assert.equal(elements.rows.children.length,8);
  const first = elements.summary.textContent;
  elements.band.value='0'; elements.band.handlers.input();
  assert.notEqual(elements.summary.textContent,first);
  elements.interval.value='0'; elements.interval.handlers.input();
  assert.equal(elements.rows.children.length,0);
  assert.match(elements.summary.textContent,/Ungültige/);
});
