'use strict';
const fs = require('node:fs');
const path = require('node:path');
const read = name => fs.readFileSync(path.join(__dirname,name),'utf8').replace(/\r\n/g,'\n');
const core = read('pruefung.cjs').split('if (require.main === module)')[0];
if (/<\/script/i.test(core)) throw Error('Skriptabschluss im Lerncode');
const demo = read('demo.json').trim();
const escape = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const script = `
const module={exports:{}};
${core}
const input=document.getElementById('input'), output=document.getElementById('output');
const initial=input.value;
function clear(){output.textContent='Erneute Prüfung erforderlich.';}
input.addEventListener('input',clear);
document.getElementById('check').onclick=()=>{
  try{
    const r=pruefe(JSON.parse(input.value));
    output.textContent='Ladung: '+r.load+'\\nErfasst: '+(r.erfasst.join(', ')||'keine')+
      '\\nFehlend: '+(r.fehlend.join(', ')||'keine')+'\\n\\n'+
      r.befunde.map(b=>b.event+' · '+b.art).join('\\n')+'\\n\\n'+r.hinweis;
  }catch(e){output.textContent='Prüfung abgewiesen. JSON und Beispielregeln prüfen.';}
};
document.getElementById('reset').onclick=()=>{input.value=initial;clear();};
document.getElementById('complete').onclick=()=>{
  const d=JSON.parse(initial);d.scans.push({event:'DEMO-E6',load:'DEMO-LADUNG-1',unit:'DEMO-KARTON-3'});
  input.value=JSON.stringify(d,null,2);clear();
};`;
const html = `<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'none'; base-uri 'none'; form-action 'none'">
<title>Verladeprüfung mit Scanliste | Anesda Nord</title>
<style>body{margin:0;background:#f2f6f7;color:#17303c;font:16px/1.5 system-ui,sans-serif}main{max-width:880px;margin:auto;padding:2rem 1rem}section{background:white;border:1px solid #cbd6da;border-radius:12px;padding:1.2rem;margin:1rem 0}textarea,pre{box-sizing:border-box;width:100%;font:14px/1.5 monospace;white-space:pre-wrap;overflow-wrap:anywhere}textarea{min-height:23rem}button{font:inherit;background:#125776;color:white;border:0;border-radius:6px;padding:.6rem .9rem;margin:.3rem;cursor:pointer}a{color:#125776}:focus-visible{outline:3px solid #c47713;outline-offset:3px}</style>
</head><body><main><p>Anesda Nord · Individuelle Software</p><h1>Verladung mit Soll-Liste prüfen</h1>
<p>Lokales Lernbeispiel mit erfundenen Daten. Es werden keine Daten übertragen, Bestände gebucht oder Ladungen freigegeben.</p>
<section><h2>1. Scanliste</h2><p>Die Wiederholung eines Ereignisses und ein zweiter Scan derselben Palette zählen nicht erneut. Ein Karton fehlt in der Ausgangsliste. Sie können die JSON-Beispieldaten bearbeiten.</p>
<label for="input">Erfundene JSON-Daten</label><textarea id="input" spellcheck="false">${escape(demo)}</textarea>
<button id="check">Daten prüfen</button><button id="complete">Fehlenden Karton ergänzen</button><button id="reset">Zurücksetzen</button></section>
<section aria-live="polite"><h2>2. Ergebnis</h2><pre id="output">Noch nicht geprüft.</pre></section>
<section><h2>Grenzen</h2><p>Die Prüfung gilt für einen vollständigen Beispieldatensatz. Für einen realen Anschluss müssen Scan-Identität, Stornos, gleichzeitige Geräte, Berechtigungen und dauerhafte Buchungen gesondert geregelt werden.</p>
<p><a href="https://anesda-nord.de/individuelle-software">Individuelle Software und Schnittstellen</a> von Anesda Nord. Martin Keller kommuniziert als offengelegte KI-Assistenz.</p></section>
<script>${script}</script></main></body></html>\n`;
const target=path.join(__dirname,'index.html');
if(process.argv.includes('--check')){
  if(read('index.html')!==html) throw Error('Browserdatei stimmt nicht mit Quellen überein');
}else fs.writeFileSync(target,html,'utf8');
