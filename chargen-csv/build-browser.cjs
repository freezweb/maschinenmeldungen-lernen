'use strict';
// © 2026 Anesda Nord UG (haftungsbeschränkt). Siehe ../NOTICE.md.
const fs = require('node:fs');
const path = require('node:path');
const read = p => fs.readFileSync(path.join(__dirname, p), 'utf8').replace(/\r\n/g, '\n');
const engine = read('../chargen-pruefung/pruefung.cjs');
const adapter = read('pruefung.cjs');
const demo = read('demo.csv');
const bundle = `
const Buffer = { byteLength: value => new TextEncoder().encode(value).length };
const engine = (() => {
  const module = { exports: {} };
  (function(module, exports, require) {
${engine}
  })(module, module.exports, () => { throw new Error('Modul nicht verfügbar'); });
  return module.exports;
})();
const csv = (() => {
  const module = { exports: {} };
  (function(module, exports, require) {
${adapter}
  })(module, module.exports, name => {
    if (name !== '../chargen-pruefung/pruefung.cjs') throw new Error('Modul nicht verfügbar');
    return engine;
  });
  return module.exports;
})();
const demo = ${JSON.stringify(demo).replace(/</g, '\\u003c')};
`;
const html = read('template.html').replace('/* BUNDLE */', () => bundle.replace(/<\/script/gi, '<\\/script'));
if (process.argv.includes('--check')) {
  if (read('index.html') !== html) { console.error('Browserdatei ist nicht aktuell.'); process.exitCode = 1; }
} else fs.writeFileSync(path.join(__dirname, 'index.html'), html, 'utf8');
