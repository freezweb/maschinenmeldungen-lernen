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
  const target = byId('target');
  const previous = target.value;
  target.replaceChildren();
  for (const id of [...r.documented, ...r.possibleOnly].sort()) {
    const option = document.createElement('option'); option.value = id; option.textContent = id; target.append(option);
  }
  const choices = [...r.documented, ...r.possibleOnly].sort();
  target.value = choices.includes(previous) ? previous : (choices[0] || '');
  renderPath();
  list('warnings', r.warnings.map(w => w.step + ': ' + w.lot + ' – ' + w.unassigned + ' ' + w.unit + ' ohne Zuordnung'));
  byId('summary').textContent = 'Nur angegebene Beziehungen. Vollständigkeit nicht belegt.';
}
function renderPath() {
  const target = byId('target').value;
  if (!target) { list('path', []); return; }
  const r = explain(data, byId('lot').value, target, byId('direction').value);
  list('path', r.path.map(e => e.step + ': ' + e.from + ' → ' + e.to + ' · ' +
    (e.kind === 'dokumentiert' ? 'dokumentiert ' + e.qty : 'möglich, offener Eingang ' + e.unassignedInput) + ' ' + e.unit));
}
byId('lot').addEventListener('change', render);
byId('direction').addEventListener('change', render);
byId('target').addEventListener('change', renderPath);
byId('export').addEventListener('click', () => {
  const start = byId('lot').value, target = byId('target').value, direction = byId('direction').value;
  if (!target) return;
  const result = explain(data, start, target, direction);
  const lines = ['Anesda Nord – hypothetischer Chargenweg', 'Start: ' + start,
    'Ziel: ' + target, 'Richtung: ' + direction, 'Status: ' + result.status,
    'Vollständigkeit: nicht belegt', '', ...result.path.map(e => e.step + ': ' + e.from + ' → ' + e.to + ' · ' +
      (e.kind === 'dokumentiert' ? 'dokumentierter Eingang ' + e.qty : 'möglich, offener Eingang ' + e.unassignedInput) + ' ' + e.unit),
    '', 'Nur Beispieldaten. Keine Mengenfortschreibung, Buchung oder Freigabe.'];
  const url = URL.createObjectURL(new Blob([lines.join('\\n') + '\\n'], { type: 'text/plain;charset=utf-8' }));
  const a = document.createElement('a'); a.href = url; a.download = 'chargenweg-beispiel.txt';
  a.click(); URL.revokeObjectURL(url);
});
render();
`
const html = read('template.html').replace('<!-- GENERATED_SCRIPT -->',
  '<script>\nconst { analyse, explain } = (() => {\n' + core.replace('module.exports = { analyse, explain }', 'return { analyse, explain }') + '\n})();\n' + ui + '\n</script>')
const target = path.join(__dirname, 'index.html')
if (process.argv.includes('--check')) {
  if (fs.readFileSync(target, 'utf8') !== html) throw Error('browser_build_veraltet')
} else fs.writeFileSync(target, html)
