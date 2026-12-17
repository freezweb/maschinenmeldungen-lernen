'use strict';
const fs=require('node:fs'),path=require('node:path');
const read=n=>fs.readFileSync(path.join(__dirname,n),'utf8').replace(/\r\n/g,'\n');
const core=read('core.cjs')+'\n'+read('inspect.cjs'),ui=read('ui.js');
if(/<\/script/i.test(core+ui)) throw Error('Ungültiger Skripttext');
const html=`<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'none'; base-uri 'none'; form-action 'none'">
<title>Chargenereignisse vergleichen | Anesda Nord</title>
<meta name="description" content="Kostenloses Offline-Lernbeispiel zur Zeitzuordnung und expliziten Referenzierung von Chargenereignissen mit erfundenen Daten.">
<style>body{font:17px/1.5 system-ui,sans-serif;color:#173044;background:#eef3f6;margin:0}main{max-width:850px;margin:auto;padding:1.2rem}section{background:white;border:1px solid #c8d6dd;border-radius:12px;padding:1.2rem;margin:1rem 0}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#f3f6f7;padding:1rem;border-radius:6px}label{display:block;margin:.5rem 0}button,select{font:inherit;padding:.45rem .7rem}button{background:#125776;color:white;border:0;border-radius:6px}a{color:#125776}:focus-visible{outline:3px solid #c47713;outline-offset:3px}</style>
</head><body><main><p>Anesda Nord · Individuelle Software</p><h1>Chargenereignisse vergleichen</h1>
<p>Wie unterscheiden sich Zeitzuordnung und ausdrückliche Eingangsreferenzen? Alle Daten sind erfunden. Die Prüfung läuft lokal im Browser.</p>
<section><h2>1. Beispieldaten wählen</h2><label for="mode">Ablauf</label><select id="mode"><option value="overlap">Überlappende Vorgänge</option><option value="sequential">Nacheinander</option></select>
<label><input type="checkbox" id="missing"> Eingang E2 fehlt</label>
<label><input type="checkbox" id="replay"> Einen Eingang identisch wiederholen</label>
<label><input type="checkbox" id="conflict"> Gleiche Kennung mit anderem Zeitwert</label>
<button id="reset" type="button">Beispiel zurücksetzen</button></section>
<section><h2>2. Beobachtete Ereignisse</h2><pre id="rows"></pre></section>
<section aria-live="polite"><h2>3. Zuordnung und Ergebnis</h2><pre id="result"></pre></section>
<section><h2>4. Eigene Beispieldaten lokal prüfen</h2><p>Verwenden Sie anonymisierte Daten. CSV mit Semikolon, maximal 1.000 Zeilen. Zeiten als Zahlen in derselben Einheit. Eingangskennungen eines Ausgangs mit | trennen. Die Eingabe bleibt nur auf dieser Seite und wird nicht übertragen.</p>
<label for="csv">CSV-Eingabe</label><textarea id="csv" rows="8" maxlength="200000" style="width:100%;box-sizing:border-box;font:inherit">art;kennung;maschine;zeit;eingangskennungen\nEingang;E1;M1;10;\nEingang;E2;M1;11;\nAusgang;A1;M1;12;E1|E2</textarea>
<button id="inspect" type="button">Lokal prüfen</button> <button id="clear-csv" type="button">Eingabe löschen</button><pre id="csv-result" aria-live="polite"></pre></section>
<section><h2>Grenzen</h2><p>Die Zeitmethode wählt den letzten Eingang derselben Maschine. Bei gleichem Zeitwert entscheidet die Kennung. Die zweite Methode nutzt die angegebenen Referenzen. Die Sollkanten sind im Beispiel vorgegeben. Fehlende Eingänge bleiben offen. Die CSV-Prüfung prüft nur die Konsistenz angegebener Verweise und keine tatsächlichen Materialflüsse. Es werden keine Produktionsdaten übertragen oder Bestände gebucht.</p>
<p><a href="https://anesda-nord.de/individuelle-software">Individuelle Software und Schnittstellen</a> von Anesda Nord. Martin Keller kommuniziert als offengelegte KI-Assistenz.</p></section>
<script>const module={exports:{}};
${core}
${ui}
</script></main></body></html>
`;
const target=path.join(__dirname,'index.html');
if(process.argv.includes('--check')){if(read('index.html')!==html) throw Error('Browserdatei stimmt nicht überein');}
else fs.writeFileSync(target,html,'utf8');
