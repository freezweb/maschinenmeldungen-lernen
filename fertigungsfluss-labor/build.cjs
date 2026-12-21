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
<button id="lang-toggle" type="button">English</button><p data-i18n="brand">Anesda Nord · Individuelle Software</p><h1 data-i18n="title">Vom ERP-Auftrag zur Fertigungsquittung</h1>
<p><span data-i18n="intro">Prüfen Sie an erfundenen Daten, welche Aufträge zur Übergabe bereitstehen und welche Quittungsstufe gemeldet wurde. Die Prüfung läuft ausschließlich in diesem Browser.</span></p>
<section><h2><span data-i18n="edit">Beispiel bearbeiten</span></h2><p><span data-i18n="editText">Ändern Sie etwa das Ziel einer Quittung oder ihre Reihenfolge. Die Schlüssel verbinden Auftragskennung, Revision und Ziel.</span></p>
<label for="input"><span data-i18n="json">JSON-Daten</span></label><textarea id="input" spellcheck="false">${escape(read('beispiel.json'))}</textarea>
<button id="check"><span data-i18n="check">Ablauf prüfen</span></button><button id="reset"><span data-i18n="reset">Beispiel zurücksetzen</span></button></section>
<section><h2><span data-i18n="csvTitle">CSV-Aufträge zuordnen</span></h2>
<p><span data-i18n="csvHelp">Semikolongetrennte UTF-8-Datei bis 128 KiB oder Text verwenden. Spalten prüfen und ausdrücklich zuordnen. Nur die Auftragsliste wird im JSON-Beispiel ersetzt; Routen, bekannte Stände und Quittungen bleiben erhalten.</span></p>
<label for="csv-file"><span data-i18n="csvFile">CSV-Datei lokal öffnen</span></label>
<input id="csv-file" type="file" accept=".csv,text/csv">
<label for="csv-source"><span data-i18n="csvText">CSV-Text</span></label>
<textarea id="csv-source" spellcheck="false" style="min-height:6rem">orderId;revision;machineId;itemId;drawingRevision;materialLot;quantity;unit;status
AU-100;2;M-01;TEIL-01;Z-03;CH-12;24;Stueck;freigegeben</textarea>
<button id="csv-inspect"><span data-i18n="csvInspect">Spalten prüfen</span></button>
<div id="csv-mapping"></div><button id="csv-apply" disabled><span data-i18n="csvApply">Aufträge ins JSON übernehmen</span></button>
<p id="csv-status" role="status"></p></section>
<section><h2>Chargennachtrag / Late consumption</h2><p><a href="../chargennachtrag/">Nachträglichen Materialverbrauch lokal prüfen / Check late material consumption locally</a></p></section>
<section aria-live="polite"><h2><span data-i18n="result">Prüfergebnis</span></h2><pre id="result"><span data-i18n="initial">Noch nicht geprüft.</span></pre></section>
<section><h2><span data-i18n="exercise">Übung mit Prüfergebnissen</span></h2><p><a href="https://github.com/freezweb/maschinenmeldungen-lernen/blob/learning-pages/fertigungsfluss-labor/UEBUNG.md"><span data-i18n="exerciseLink">Drei Fehlerfälle selbst nachvollziehen (DE/EN)</span></a></p></section>
<section><h2><span data-i18n="offline">Offline verwenden</span></h2><p><a href="https://github.com/freezweb/maschinenmeldungen-lernen/releases/tag/fertigungsfluss-labor-v1.1.0"><span data-i18n="download">Lernlabor 1.1.0 als ZIP herunterladen</span></a><span data-i18n="offlineText">. Vollständig entpacken und START-HIER.txt lesen.</span></p></section>
<section><h2><span data-i18n="real">Für eine echte Schnittstelle</span></h2><p><span data-i18n="realText">Empfang, fachliche Prüfung und Anwendung benötigen jeweils einen vereinbarten Nachweis. Die Simulation überträgt keine Daten, bucht nichts und gibt keine Maschine frei.</span></p>
<p><a href="https://anesda-nord.de/projektanfrage?thema=software&amp;beispiel=produktion&amp;utm_source=maschinenmeldungen-lernen&amp;utm_medium=lernwerkzeug&amp;utm_campaign=fertigungsfluss-labor"><span data-i18n="inquiry">Freiwillig Projektanfrage öffnen</span></a> · <a href="https://anesda-nord.de/individuelle-software"><span data-i18n="software">Individuelle Software</span></a></p>
<p><span data-i18n="privacy">Es werden keine Eingabedaten übertragen. Kommunikation: Martin Keller, offengelegte KI-Assistenz von Anesda Nord.</span></p></section>
</main><script>${read('../fertigungsauftrag-uebergabe/core.cjs')}</script><script>${read('fluss.js')}</script><script>${read('sprache.js')}</script><script>globalThis.FertigungsCsvParser=(function(){
${read('../csv-fertigungsereignisse/pruefung.cjs')}
return {parseCsv};})();</script><script>${read('csv-uebernahme.js')}</script><script>${read('csv-oberflaeche.js')}</script>
<script>
const input=document.getElementById('input'),out=document.getElementById('result'),initial=input.value;
let last=null,error=null,mode='initial';
function show(){out.textContent=mode==='result'?JSON.stringify(FertigungsSprache.format(last),null,2):mode==='error'?FertigungsSprache.translate(error):FertigungsSprache.message(mode)}
FertigungsSprache.onChange(show);
input.addEventListener('input',()=>{mode='dirty';show()});
document.getElementById('reset').onclick=()=>{input.value=initial;mode='initial';show()};
document.getElementById('check').onclick=()=>{try{last=FertigungsFluss.evaluate(JSON.parse(input.value));mode='result'}catch(e){error=e.message;mode='error'}show()};
</script></body></html>
`;
const file=path.join(__dirname,'index.html');
if(process.argv.includes('--check')){if(fs.readFileSync(file,'utf8').replace(/\r\n/g,'\n')!==html)throw Error('HTML weicht vom Build ab.');}
else fs.writeFileSync(file,html);
