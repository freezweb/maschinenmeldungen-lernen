const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
for (const lang of ['index.html', 'index.en.html']) {
  test(lang + ' imports locally and preserves the previous input on failure', async () => {
    const html = fs.readFileSync(lang, 'utf8');
    const elements = Object.fromEntries(['csvfile','data','result','check','aggregate','reset'].map(k => [k, {}]));
    const context = vm.createContext({document: {getElementById: k => elements[k]}});
    vm.runInContext(fs.readFileSync('model.js','utf8'), context);
    vm.runInContext(fs.readFileSync('csv.js','utf8'), context);
    const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
    assert.equal(scripts.length, 1);
    vm.runInContext(scripts[0][1], context);
    const sample = fs.readFileSync('example.csv','utf8');
    elements.csvfile.files = [{size: sample.length, text: async () => sample}];
    await elements.csvfile.onchange();
    assert.equal(JSON.parse(elements.data.value).transfer.length, 2);
    elements.check.onclick();
    assert.equal(JSON.parse(elements.result.textContent).consistent, true);
    const old = elements.data.value;
    elements.csvfile.files = [{size: 5, text: async () => 'wrong'}];
    await elements.csvfile.onchange();
    assert.equal(elements.data.value, old);
    elements.reset.onclick();
    assert.equal(JSON.parse(elements.data.value).transfer.length, 2);
  });
}
