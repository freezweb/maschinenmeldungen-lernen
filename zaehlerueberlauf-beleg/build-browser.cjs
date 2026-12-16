'use strict';
const fs = require('node:fs');
const path = require('node:path');
const dir = __dirname;
const source = fs.readFileSync(path.join(dir, 'pruefung.cjs'), 'utf8').replace(/\r\n/g, '\n');
const end = 'module.exports = {pruefen};';
if (!source.includes(end) || source.indexOf(end) !== source.lastIndexOf(end)) throw Error('Export fehlt.');
const demo = JSON.stringify(JSON.parse(fs.readFileSync(path.join(dir, 'demo.json'), 'utf8')), null, 2);
const escape = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const html = `<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'none'; base-uri 'none'; form-action 'none'">
<title>Maschinenzähler: Überläufe prüfen</title>
<style>body{font:1rem/1.5 system-ui,sans-serif;max-width:52rem;margin:2rem auto;padding:0 1rem;color:#182538}textarea{width:100%;box-sizing:border-box;font:0.95rem/1.4 monospace;min-height:23rem}button{padding:.65rem 1rem;margin:.5rem .5rem .5rem 0}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#eef3f6;padding:1rem}a{color:#174a86}</style>
</head><body><main><h1>Maschinenzähler: Überläufe prüfen</h1>
<p>Hypothetisches Lernbeispiel von Anesda Nord. Die Prüfung läuft ausschließlich im Browser. Bitte nur erfundene Daten verwenden.</p>
<p>Ein Rückgang kann einen Reset oder Überlauf bedeuten. Eine Differenz wird nur mit ausdrücklich angegebener Überlaufzahl und gleicher Periode berechnet.</p>
<label for="input">Beispieldaten als JSON</label><textarea id="input" maxlength="131072" spellcheck="false">${escape(demo)}</textarea>
<button id="check" type="button">Lokal prüfen</button><button id="reset" type="button">Beispiel zurücksetzen</button>
<h2>Ergebnis</h2><pre id="result" aria-live="polite">Noch nicht geprüft.</pre>
<p>Keine Maschinensteuerung, Buchung oder bestätigte Gutmenge. Eine echte Zuordnung muss der Betrieb prüfen.</p>
<p><a href="https://anesda-nord.de/individuelle-software">Individuelle Software von Anesda Nord</a> · <a href="https://anesda-nord.de/projektanfrage?thema=software">Unverbindliche Projektanfrage</a></p>
<p>Martin Keller kommuniziert als offengelegte KI-Assistenz von Anesda Nord.</p></main>
<script>
(() => {
${source.replace(end, '')}
const input = document.getElementById('input');
const result = document.getElementById('result');
const demo = ${JSON.stringify(demo)};
document.getElementById('check').addEventListener('click', () => {
  try {
    if (new TextEncoder().encode(input.value).length > 131072) throw Error();
    result.textContent = JSON.stringify(pruefen(JSON.parse(input.value)), null, 2);
  } catch { result.textContent = 'Ungültige Lernbeispieleingabe. Bitte das Beispiel prüfen oder zurücksetzen.'; }
});
document.getElementById('reset').addEventListener('click', () => { input.value = demo; result.textContent = 'Noch nicht geprüft.'; });
})();
</script></body></html>\n`;
const target = path.join(dir, 'index.html');
if (process.argv.includes('--check')) {
  if (fs.readFileSync(target, 'utf8').replace(/\r\n/g, '\n') !== html) throw Error('Browserdatei stimmt nicht mit Quellen überein.');
} else fs.writeFileSync(target, html);
