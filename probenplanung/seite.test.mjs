import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

test('erzeugte Offline-Seite berechnet, meldet Fehler und setzt Grenzfall', () => {
  const html = readFileSync(new URL('index.html', import.meta.url), 'utf8');
  const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  const handlers = {};
  const form = {
    elements: {bedarf:{value:'6000'},kapazitaet:{value:'2500'},proben:{value:'10'},regel:{value:'inklusive'}},
    querySelector: () => ({}),
    addEventListener: (name, fn) => { handlers[name] = fn; }
  };
  const result = {}, error = {};
  const grenze = { addEventListener: (name, fn) => { handlers.grenze = fn; } };
  const elements = {'#planung':form,'#ergebnis':result,'#fehler':error,'#grenze':grenze};
  runInNewContext(script, { document:{ querySelector: key => elements[key] }, Intl });
  assert.match(result.textContent, /3 Chargen.*30 Prüfstücke.*6\.030/);
  form.elements.kapazitaet.value = '10';
  let prevented = false;
  handlers.submit({preventDefault: () => { prevented = true; }});
  assert.equal(prevented, true);
  assert.equal(result.textContent, '');
  assert.match(error.textContent, /kapazität/i);
  handlers.grenze();
  assert.match(result.textContent, /2 Chargen.*20 Prüfstücke.*2\.511/);
  assert.equal(error.textContent, '');
  form.elements.regel.value = 'exklusive';
  form.elements.proben.value = '1';
  handlers.submit({preventDefault: () => {}});
  assert.match(result.textContent, /1 Charge, 1 Prüfstück, 2\.492 Stück/);
  assert.doesNotMatch(html, /\b(?:fetch|XMLHttpRequest|sendBeacon)\s*\(/);
});
