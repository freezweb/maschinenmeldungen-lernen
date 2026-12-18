'use strict'
const fs = require('node:fs')
const path = require('node:path')
const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8')
const core = read('analyse.cjs')
const demo = JSON.stringify(JSON.parse(read('demo.json'))).replace(/</g, '\u003c')
const ui = `
const data = ${demo};
const byId = id => document.getElementById(id);
for (const row of data.lots) {
  const option = document.createElement('option');
  option.value = row.id; option.textContent = row.id; byId('lot').append(option);
}
byId('lot').value = 'DEMO-HART-B';
function list(id, values) {
  const ul = byId(id); ul.replaceChildren();
  for (const value of values.length ? values : ['Keine angegeben']) {
    const li = document.createElement('li'); li.textContent = value; ul.append(li);
  }
}
function render() {
  const r = analyse(data, byId('lot').value, byId('direction').value);
  list('known', r.documented); list('possible', r.possibleOnly);
  list('warnings', r.warnings.map(w => w.step + ': ' + w.lot + ' – ' + w.unassigned + ' ' + w.unit + ' ohne Zuordnung'));
  byId('summary').textContent = 'Nur angegebene Beziehungen. Vollständigkeit nicht belegt.';
}
byId('lot').addEventListener('change', render);
byId('direction').addEventListener('change', render);
render();
`
const html = read('template.html').replace('<!-- GENERATED_SCRIPT -->',
  '<script>\nconst analyse = (() => {\n' + core.replace('module.exports = { analyse }', 'return analyse') + '\n})();\n' + ui + '\n</script>')
const target = path.join(__dirname, 'index.html')
if (process.argv.includes('--check')) {
  if (fs.readFileSync(target, 'utf8') !== html) throw Error('browser_build_veraltet')
} else fs.writeFileSync(target, html)
