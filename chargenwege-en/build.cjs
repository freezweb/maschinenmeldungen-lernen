'use strict';
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const source = read('chargen-pruefung/pruefung.cjs');
const boundary = '\nmodule.exports = { analyse, Eingabefehler, MAX_BYTES };';
if (source.split(boundary).length !== 2) throw Error('Review engine boundary');
const fixture = JSON.parse(read('chargen-pruefung/demo.json'));
const { analyse } = require('../chargen-pruefung/pruefung.cjs');
for (const row of fixture.chargen) analyse(fixture, row.id);
const script = (source.split(boundary)[0] + '\n' + read('chargenwege-en/view.js') +
  '\nmountLotViewEnglish(document, ' + JSON.stringify(fixture) + ', analyse);').replace(/<\/script/gi, '<\\/script');
const template = read('chargenwege-en/template.html');
const marker = '<!-- GENERATED_SCRIPT -->';
if (template.split(marker).length !== 2) throw Error('Review template marker');
const page = template.replace(marker, '<script>' + script + '</script>');
const target = path.join(root, 'chargenwege-en.html');
if (process.argv.includes('--check')) {
  if (fs.readFileSync(target, 'utf8') !== page) throw Error('Generated English page differs');
} else fs.writeFileSync(target, page);
