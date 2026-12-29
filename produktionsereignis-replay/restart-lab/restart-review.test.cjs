'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const core = require('./restart-core.js');
let count = 0;
for (const [file, lang, filename] of [
  ['index.de.html', 'de', 'wiederanlauf-pruefbericht.txt'],
  ['index.html', 'en', 'restart-review-note.txt']
]) {
  const html = fs.readFileSync(path.join(__dirname, file), 'utf8');
  const match = html.match(/<script id="restart-review-export">([\s\S]*?)<\/script>/);
  assert.ok(match);
  for (const fault of ['none', 'before', 'after-booking', 'after-commit'])
    for (const conflict of [false, true])
      for (const quantity of [1, 12, 1000]) {
        let click, blob, download, revoked = false;
        const fields = {
          settings: {checkValidity: () => true}, quantity: {value: String(quantity)},
          fault: {value: fault}, conflict: {checked: conflict},
          'review-id': {checked: true}, 'review-atomic': {checked: false},
          'review-conflict': {checked: false},
          'review-download': {addEventListener: (event, fn) => {assert.equal(event, 'click'); click = fn;}}
        };
        const document = {
          documentElement: {lang}, getElementById: id => fields[id],
          createElement: tag => {
            assert.equal(tag, 'a');
            return {click() {download = this.download; assert.equal(this.href, 'blob:test');}};
          }
        };
        class FakeBlob {constructor(parts, options) {this.text = parts.join(''); this.type = options.type;}}
        const URL = {createObjectURL: b => {blob = b; return 'blob:test';},
          revokeObjectURL: u => {assert.equal(u, 'blob:test'); revoked = true;}};
        vm.runInNewContext(match[1], {document, RestartLab: core, Blob: FakeBlob, URL, setTimeout: fn => fn()});
        click();
        assert.equal(download, filename);
        assert.ok(revoked && blob.text.includes('\n'));
        assert.ok(blob.text.includes(String(quantity)) && blob.text.includes(fault));
        assert.ok(blob.text.includes(lang === 'de' ? 'offen' : 'open'));
        for (const mode of ['split', 'atomic']) {
          const result = core.run(mode, fault, quantity, conflict);
          assert.ok(blob.text.includes(result.trace.join(' → ')));
        }
        fields.settings.checkValidity = () => false;
        download = undefined; click(); assert.equal(download, undefined);
        count++;
      }
}
console.log(count + ' bilingual review scenarios passed');
