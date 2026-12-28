const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

for (const script of ['brief.js', 'brief.en.js']) {
  test(`${script}: print only a current local summary and clear it after printing`, () => {
    const handlers = new Map(), elements = new Map(), classes = new Set();
    function element(id) {
      if (!elements.has(id)) elements.set(id, {
        hidden: false, value: '', textContent: '',
        addEventListener(type, fn) { handlers.set(`${id}:${type}`, fn); }
      });
      return elements.get(id);
    }
    const document = {getElementById: element, body: {classList: {
      add: x => classes.add(x), remove: x => classes.delete(x)
    }}};
    let prints = 0;
    const window = {
      addEventListener(type, fn) { handlers.set(`window:${type}`, fn); },
      print() {
        prints++;
        assert.ok(classes.has('printing-brief'));
        assert.equal(element('print-brief').textContent, '<fictional summary>');
      }
    };
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, script), 'utf8'), {document, window});
    element('result').hidden = true;
    handlers.get('print:click')();
    assert.equal(prints, 0);
    element('result').hidden = false;
    element('preview').value = '<fictional summary>';
    handlers.get('print:click')();
    assert.equal(prints, 1);
    handlers.get('window:afterprint')();
    assert.equal(element('print-brief').textContent, '');
    assert.equal(classes.size, 0);
    handlers.get('brief-form:input')();
    assert.equal(element('result').hidden, true);
    assert.equal(element('preview').value, '');
    handlers.get('print:click')();
    assert.equal(prints, 1);
  });
}
