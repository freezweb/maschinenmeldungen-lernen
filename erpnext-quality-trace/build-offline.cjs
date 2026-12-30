'use strict';
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8');
let html = read('index.html');
function replaceOnce(from, to) {
  assert.equal(html.split(from).length, 2, 'Expected exactly one occurrence of ' + from);
  html = html.replace(from, () => to);
}
for (const name of ['quality-trace.js', 'quality-trace-ui.js']) {
  const js = read(name);
  assert(!/<\/script/i.test(js), 'Unsafe inline script terminator');
  replaceOnce('<script src="' + name + '"></script>', '<script>\n' + js + '\n</script>');
}
replaceOnce('<meta charset="utf-8">',
  '<meta charset="utf-8">\n  <meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\'; style-src \'unsafe-inline\'; connect-src \'none\'; object-src \'none\'; base-uri \'none\'; form-action \'none\'">');
replaceOnce('href="README.md"', 'href="https://github.com/freezweb/maschinenmeldungen-lernen/tree/main/erpnext-quality-trace"');
replaceOnce('utm_medium=pages', 'utm_medium=offline');
const target = path.join(__dirname, 'index-offline.html');
if (process.argv.includes('--check')) {
  assert.equal(fs.readFileSync(target, 'utf8'), html, 'Offline file differs from source');
  console.log('Offline file matches source');
} else {
  fs.writeFileSync(target, html, 'utf8');
  console.log('Offline file generated');
}
