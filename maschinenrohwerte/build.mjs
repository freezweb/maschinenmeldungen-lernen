import { readFileSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const read = name => readFileSync(new URL(name, import.meta.url), 'utf8');
const demo = read('demo.json').trim().replaceAll('&', '&amp;').replaceAll('<', '&lt;');
const module = read('pruefung.mjs').replace(/^export /gm, '');
const html = read('template.html').replace('__DEMO__', () => demo).replace('__MODULE__', () => module);
if (process.argv.includes('--check')) assert.equal(read('index.html'), html);
else writeFileSync(new URL('index.html', import.meta.url), html);
