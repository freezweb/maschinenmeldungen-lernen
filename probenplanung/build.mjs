import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const read = name => readFileSync(new URL(name, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const code = ['planung.mjs', 'browser.mjs'].map(name =>
  read(name).replace(/^import .*;\r?\n/gm, '').replace(/^export function /gm, 'function ').replace(/\r\n/g, '\n')
).join('\n');
const html = read('seite.html.in').replace('/* GENERATED_CODE */', () => code);
const target = new URL('index.html', import.meta.url);
if (process.argv.includes('--check')) {
  if (read('index.html') !== html) throw new Error('Browserseite ist nicht aktuell.');
} else writeFileSync(fileURLToPath(target), html);
