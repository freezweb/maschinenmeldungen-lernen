'use strict';
const fs=require('node:fs'), path=require('node:path');
const root=path.resolve(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8').replace(/\r\n/g,'\n');
const sources={trace:read('chargen-pruefung/pruefung.cjs'), balance:read('chargenbilanz/pruefung.cjs'), csv:read('chargenbilanz/csv.cjs')};
for(const s of Object.values(sources)) if(/<\/script/i.test(s)) throw Error('Skriptabschluss im Modul');
const factories=Object.entries(sources).map(([id,s])=>JSON.stringify(id)+':function(module,require){\n'+s+'\n}').join(',\n');
const app=read('chargenbilanz/browser-app.js');
if(/<\/script/i.test(app)) throw Error('Skriptabschluss im Browsercode');
const script=`const factories={${factories}}, cache={};
function load(id){
  if(id==='empty')return {};
  if(cache[id])return cache[id].exports;
  if(!factories[id])throw Error('Unbekanntes Modul');
  const m={exports:{}};cache[id]=m;
  const paths={'node:fs':'empty','../chargen-pruefung/pruefung.cjs':'trace'};
  factories[id](m,name=>load(paths[name]));return m.exports;
}
const {analyse}=load('balance');
const {parseCsv}=load('csv');
`+app;
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const html=`<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Chargenbilanz prüfen | Anesda Nord</title>
<style>body{margin:0;background:#f2f6f7;color:#17303c;font:16px/1.5 system-ui,sans-serif}main,footer{max-width:920px;margin:auto;padding:1.2rem}section{background:white;border:1px solid #cbd6da;border-radius:12px;padding:1.2rem;margin:1rem 0}textarea,pre{box-sizing:border-box;width:100%;font:14px/1.5 monospace;white-space:pre-wrap;overflow-wrap:anywhere}textarea{min-height:20rem}button,select{font:inherit;padding:.5rem .8rem;margin:.25rem;border-radius:6px}button{background:#125776;color:white;border:0;cursor:pointer}a{color:#125776}:focus-visible{outline:3px solid #c47713;outline-offset:3px}</style>
</head><body><main><p>Anesda Nord · Individuelle Software</p><h1>Chargenbilanz und Nachverfolgung</h1>
<p>Offline-Lernbeispiel mit erfundenen Daten. Mengen und Beziehungen lassen sich lokal prüfen. Es werden keine Daten übertragen oder Bestände gebucht.</p>
<section><h2>1. Beispieldaten prüfen</h2><p>12 kg Eingang verteilen sich auf 10,5 kg Lieferung, 0,5 kg Ausschuss und 1 kg rechnerisch unverwendetes Material. Ändern Sie die JSON-Daten für eigene erfundene Varianten.</p>
<p><a href="demo.csv" download>Erfundene CSV-Vorlage herunterladen</a></p>
<label for="csv-file">Erfundene Semikolon-CSV lokal öffnen (UTF-8, maximal 128 KiB)</label>
<input id="csv-file" type="file" accept=".csv,text/csv"><p id="csv-status" role="status"></p>
<label for="input">Erfundene Bewegungen (JSON)</label><textarea id="input" spellcheck="false">${esc(read('chargenbilanz/demo.json').trim())}</textarea>
<label for="query">Charge für die Nachverfolgung</label><select id="query"><option value="">Nur Bilanz</option><option>DEMO-ROH-C</option><option>DEMO-LIEFER-02</option><option>DEMO-ROH-A</option></select>
<p><button id="check">Prüfen</button><button id="invalid">Widerspruch laden</button><button id="reset">Zurücksetzen</button></p></section>
<section aria-live="polite"><h2>2. Ergebnis</h2><pre id="output">Noch nicht geprüft.</pre></section>
<section><h2>3. Eigene Schnittstelle besprechen</h2>
<p>Wenn Chargenbewegungen zwischen Ihren Programmen abgeglichen werden sollen, können Sie den gewünschten Ablauf in einer freiwilligen Projektanfrage beschreiben. Dieses Lernbeispiel überträgt keine eingegebenen Daten.</p>
<p><a href="https://anesda-nord.de/projektanfrage?thema=software&amp;beispiel=charge&amp;utm_source=maschinenmeldungen-lernen&amp;utm_medium=lernwerkzeug&amp;utm_campaign=chargenbilanz">Projektanfrage zu Chargen öffnen</a></p></section>
<section><h2>Grenzen</h2><p>Die Bilanz prüft angegebene Mengen und Reihenfolgen. Die Beziehungen zeigen mögliche Wege. Einzelne Rohmaterialanteile nach einer Mischung, physische Herkunft und Vollständigkeit sind damit nicht bewiesen.</p>
<p><a href="README.md">Regeln und Konsolenfassung</a> · <a href="https://anesda-nord.de/individuelle-software">Individuelle Produktionssoftware</a></p></section></main>
<footer><p>Eigene Anbieterinformation von Anesda Nord UG (haftungsbeschränkt). Martin Keller ist die offengelegte KI-Assistenz.</p><p><a href="mailto:martin.keller@anesda-nord.de">martin.keller@anesda-nord.de</a> · <a href="https://anesda-nord.de/impressum">Impressum</a></p><p>© 2026 Anesda Nord. Rechte vorbehalten.</p></footer>
<script>${script}</script></body></html>
`;
const target=path.join(__dirname,'index.html');
if(process.argv.includes('--check')){
  if(fs.readFileSync(target,'utf8').replace(/\r\n/g,'\n')!==html)throw Error('Browserdatei veraltet');
}else fs.writeFileSync(target,html,'utf8');
