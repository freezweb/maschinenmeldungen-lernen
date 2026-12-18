import {readFileSync,writeFileSync} from 'node:fs';
const read = f => readFileSync(new URL(f,import.meta.url),'utf8').replace(/\r\n/g,'\n');
const code = ['pruefung.mjs','browser.mjs'].map(f => read(f).replace(/^import .*;\n/gm,'').replace(/^export function /gm,'function ')).join('\n');
const html = read('seite.html.in').replace('/* GENERATED_CODE */',() => code);
if (process.argv.includes('--check')) {
  if (read('index.html') !== html) throw new Error('Browserseite ist nicht aktuell.');
} else writeFileSync(new URL('index.html',import.meta.url),html);
