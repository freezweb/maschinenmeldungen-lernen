'use strict';
const fs=require('node:fs'),path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,p),'utf8').replace(/\r\n/g,'\n');
const escape=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const html=`<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Fertigungsfluss prüfen | Anesda Nord</title>
<meta name="description" content="Kostenlose lokale Lernhilfe: ERP-Aufträge und Fertigungsquittungen anhand erfundener Daten prüfen.">
<link rel="canonical" href="https://freezweb.github.io/maschinenmeldungen-lernen/fertigungsfluss-labor/">
<style>
body{font:16px/1.5 system-ui,sans-serif;background:#f3f6f7;color:#17303c;margin:0}
main{max-width:900px;margin:auto;padding:2rem 1rem}section{background:white;border:1px solid #cbd6da;border-radius:12px;padding:1.2rem;margin:1rem 0}
textarea,pre{box-sizing:border-box;width:100%;font:14px/1.5 monospace;white-space:pre-wrap;overflow-wrap:anywhere}
textarea{min-height:26rem}button{font:inherit;background:#125776;color:white;border:0;border-radius:6px;padding:.6rem 1rem;margin:.3rem;cursor:pointer}
a{color:#125776}:focus-visible{outline:3px solid #c47713;outline-offset:3px}
</style></head><body><main>
<p>Anesda Nord · Individuelle Software</p><h1>Vom ERP-Auftrag zur Fertigungsquittung</h1>
<p>Prüfen Sie an erfundenen Daten, welche Aufträge zur Übergabe bereitstehen und welche Quittungsstufe gemeldet wurde. Die Prüfung läuft ausschließlich in diesem Browser.</p>
<section><h2>Beispiel bearbeiten</h2><p>Ändern Sie etwa das Ziel einer Quittung oder ihre Reihenfolge. Die Schlüssel verbinden Auftragskennung, Revision und Ziel.</p>
<label for="input">JSON-Daten</label><textarea id="input" spellcheck="false">${escape(read('beispiel.json'))}</textarea>
<button id="check">Ablauf prüfen</button><button id="reset">Beispiel zurücksetzen</button></section>
<section aria-live="polite"><h2>Prüfergebnis</h2><pre id="result">Noch nicht geprüft.</pre></section>
<section><h2>Übung mit Prüfergebnissen</h2><p><a href="https://github.com/freezweb/maschinenmeldungen-lernen/blob/learning-pages/fertigungsfluss-labor/UEBUNG.md">Drei Fehlerfälle selbst nachvollziehen (DE/EN)</a></p></section>
<section><h2>Offline verwenden</h2><p><a href="https://github.com/freezweb/maschinenmeldungen-lernen/releases/tag/fertigungsfluss-labor-v1.0.0">Lernlabor als ZIP herunterladen</a>. Vollständig entpacken und START-HIER.txt lesen.</p></section>
<section><h2>Für eine echte Schnittstelle</h2><p>Empfang, fachliche Prüfung und Anwendung benötigen jeweils einen vereinbarten Nachweis. Die Simulation überträgt keine Daten, bucht nichts und gibt keine Maschine frei.</p>
<p><a href="https://anesda-nord.de/projektanfrage?thema=software&amp;beispiel=produktion&amp;utm_source=maschinenmeldungen-lernen&amp;utm_medium=lernwerkzeug&amp;utm_campaign=fertigungsfluss-labor">Freiwillig Projektanfrage öffnen</a> · <a href="https://anesda-nord.de/individuelle-software">Individuelle Software</a></p>
<p>Es werden keine Eingabedaten übertragen. Kommunikation: Martin Keller, offengelegte KI-Assistenz von Anesda Nord.</p></section>
</main><script>${read('../fertigungsauftrag-uebergabe/core.cjs')}</script><script>${read('fluss.js')}</script>
<script>
const input=document.getElementById('input'),out=document.getElementById('result'),initial=input.value;
input.addEventListener('input',()=>{out.textContent='Erneute Prüfung erforderlich.'});
document.getElementById('reset').onclick=()=>{input.value=initial;out.textContent='Noch nicht geprüft.'};
document.getElementById('check').onclick=()=>{try{out.textContent=JSON.stringify(FertigungsFluss.evaluate(JSON.parse(input.value)),null,2)}catch(e){out.textContent=e.message}};
</script></body></html>
`;
const file=path.join(__dirname,'index.html');
if(process.argv.includes('--check')){if(fs.readFileSync(file,'utf8').replace(/\r\n/g,'\n')!==html)throw Error('HTML weicht vom Build ab.');}
else fs.writeFileSync(file,html);
