const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
test('print uses a local text-only brief and print-only styling', () => {
  const html = fs.readFileSync(__dirname + '/index.en.html','utf8');
  const js = fs.readFileSync(__dirname + '/brief.en.js','utf8');
  assert.match(html, /id="print-brief"/);
  assert.match(html, /@media print/);
  assert.match(js, /printBrief\.textContent = preview\.value/);
  assert.match(js, /result\.hidden \|\| !preview\.value/);
  assert.match(js, /afterprint/);
  assert.doesNotMatch(js, /innerHTML|window\.open/);
});
