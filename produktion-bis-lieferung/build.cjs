'use strict';
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8').replace(/\r\n/g, '\n').replace(/^#![^\n]*\n/, '');
const sources = {
  handover: read('fertigungsauftrag-uebergabe/core.cjs'),
  feedback: read('mehrchargen-rueckmeldung/pruefung.cjs'),
  shipment: read('lieferchargen-zuordnung/pruefung.cjs'),
  flow: read('produktion-bis-lieferung/pruefung.cjs')
};
for (const source of Object.values(sources)) {
  if (/<\/script/i.test(source)) throw Error('Unsicherer Skriptabschluss im Lerncode.');
}
const escape = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const wrappers = Object.entries(sources).map(([id, source]) =>
  JSON.stringify(id) + ':function(module,require){\n' + source + '\n}'
).join(',\n');
const script = `
const factories={${wrappers}}, cache={};
const paths={'node:fs':'empty','../fertigungsauftrag-uebergabe/core.cjs':'handover',
  '../mehrchargen-rueckmeldung/pruefung.cjs':'feedback',
  '../lieferchargen-zuordnung/pruefung.cjs':'shipment'};
function load(id){
  if(id==='empty')return {};
  if(cache[id])return cache[id].exports;
  if(!factories[id])throw Error('Unbekanntes Modul');
  const module={exports:{}};cache[id]=module;
  const req=name=>load(paths[name]);factories[id](module,req);return module.exports;
}
const {pruefen}=load('flow');
const input=document.getElementById('input'), output=document.getElementById('output');
const initial=input.value;
function clear(){output.textContent='Erneute Prüfung erforderlich.';}
input.addEventListener('input',clear);
document.getElementById('check').onclick=()=>{
  try{output.textContent=JSON.stringify(pruefen(JSON.parse(input.value)),null,2);}
  catch(e){output.textContent='Prüfung abgewiesen: '+e.message;}
};
document.getElementById('reset').onclick=()=>{input.value=initial;clear();};
document.getElementById('complete').onclick=()=>{
  const data=JSON.parse(initial);data.lieferungen[1].zuordnungen[1].menge_g=3000;
  input.value=JSON.stringify(data,null,2);clear();
};`;
const html = `<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Vom Auftrag bis zur Liefercharge | Anesda Nord</title>
<style>body{margin:0;background:#f2f6f7;color:#17303c;font:16px/1.5 system-ui,sans-serif}main{max-width:920px;margin:auto;padding:2rem 1rem}section{background:white;border:1px solid #cbd6da;border-radius:12px;padding:1.2rem;margin:1rem 0}textarea,pre{box-sizing:border-box;width:100%;font:14px/1.5 monospace;white-space:pre-wrap;overflow-wrap:anywhere}textarea{min-height:24rem}button{font:inherit;background:#125776;color:white;border:0;border-radius:6px;padding:.6rem .9rem;margin:.3rem;cursor:pointer}a{color:#125776}:focus-visible{outline:3px solid #c47713;outline-offset:3px}</style>
</head><body><main><p><a href="index.en.html" lang="en" hreflang="en">English</a></p><p>Anesda Nord · Individuelle Software</p><h1>Vom Auftrag bis zur Liefercharge</h1>
<p>Lokales Lernbeispiel für Auftragsdaten, Maschinenrückmeldungen und Lieferzuordnungen.
Alle Daten sind erfunden. Es werden keine Daten übertragen oder Bestände gebucht.</p>
<section><h2>1. Beispieldaten</h2><p>Die Wiederholung von E-1 zählt einmal. Bei L-02 fehlen
3.000 g in der Zuordnung. Sie können die JSON-Daten ändern und erneut prüfen.</p>
<label for="input">JSON-Daten</label><textarea id="input" spellcheck="false">${escape(read('produktion-bis-lieferung/demo.json').trim())}</textarea>
<button id="check">Daten prüfen</button><button id="reset">Zurücksetzen</button>
<button id="complete">Vollständige Beispielzuordnung laden</button></section>
<section aria-live="polite"><h2>2. Prüfergebnis</h2><pre id="output">Noch nicht geprüft.</pre></section>
<section><h2>Grenzen</h2><p>Ein rechnerisch passender Datensatz belegt keine physische
Herkunft oder tatsächliche Maschinenannahme. Für einen realen Anschluss müssen
Quittungen, Berechtigungen, Zeitfolge und Korrekturen vereinbart werden.</p>
<p>Fehlt in Ihrem Betrieb eine Verbindung zwischen Auftrag, Fertigungsrückmeldung und Lieferung? <a href="https://anesda-nord.de/projektanfrage?thema=software&amp;utm_source=maschinenmeldungen-lernen&amp;utm_medium=lernwerkzeug&amp;utm_campaign=produktion-bis-lieferung">Eigenen Datenweg unverbindlich beschreiben</a>.</p>
<p><a href="https://anesda-nord.de/individuelle-software">Individuelle Software und Schnittstellen</a>
von Anesda Nord. Martin Keller kommuniziert als offengelegte KI-Assistenz.</p></section>
<script>${script}</script></main></body></html>
`;
const target = path.join(__dirname, 'index.html');
if (process.argv.includes('--check')) {
  if (fs.readFileSync(target, 'utf8').replace(/\r\n/g, '\n') !== html) throw Error('Browserdatei stimmt nicht mit Quellen überein.');
} else fs.writeFileSync(target, html, 'utf8');
