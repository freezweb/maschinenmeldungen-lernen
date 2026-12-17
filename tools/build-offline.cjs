const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const escape = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const logo = fs.readFileSync(path.join(root, 'assets/anesda-logo.png')).toString('base64');
const css = read('assets/csv-check.css');
const script = read('assets/csv-check.js').replace(/<\/script/gi, '<\\/script');
const sample = read('data/meldungen.csv');
const html = `<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Maschinenmeldungen verstehen – Offline-Lernhilfe | Anesda Nord</title>
<meta name="description" content="Kostenlose Offline-Lernhilfe mit sechs erfundenen CSV-Meldungen: Wiederholungen, fehlende Aufträge und widersprüchliche Mengen prüfen.">
<style>html{font:16px/1.6 system-ui,sans-serif;color:#17252d;background:#fff}body{max-width:62rem;margin:auto;padding:1rem}header{display:flex;align-items:center;gap:1rem}header img{width:90px;height:auto}h1{font-size:clamp(1.7rem,5vw,2.7rem);line-height:1.2}.button{display:inline-block;background:#007a9e;color:#fff;border:1px solid #007a9e;border-radius:28px;padding:.8rem 1.4rem;font:inherit;font-weight:700;cursor:pointer}.button:disabled{opacity:.55;cursor:default}.button.secondary{color:#006e92;background:#fff}.button:focus-visible,a:focus-visible{outline:3px solid #17252d;outline-offset:3px}a{color:#006e92}footer{margin-top:2rem;padding-top:1rem;border-top:1px solid #c5d5dc}.entry-effort-note{font-size:.94rem;color:#40535d}[hidden]{display:none!important}${css}</style></head>
<body><header><img src="data:image/png;base64,${logo}" alt="ANESDA – Die technischen Problemlöser"><strong>Anesda Nord</strong></header>
<main><h1>Maschinenmeldungen verstehen</h1><p>Eine kostenlose Offline-Lernhilfe mit sechs <strong>vollständig erfundenen</strong> CSV-Meldungen. Was passiert bei Wiederholungen, fehlenden Aufträgen und widersprüchlichen Mengen?</p>
<p>Das Beispiel nimmt keine Buchungen vor und verbindet keine Maschine. Verwenden Sie ausschließlich erfundene Daten.</p>
<div class="csv-check" data-csv-check><h2>Das Beispiel selbst prüfen</h2><label for="machine-csv-input">CSV im Beispielformat</label>
<p id="csv-help">Semikolon, unveränderte Spaltenüberschriften, höchstens 100 Meldungen. Im Beispiel: positive ganze Stückzahlen und Zeitangaben mit Zeitzone.</p>
<textarea id="machine-csv-input" rows="12" spellcheck="false" aria-describedby="csv-help">${escape(sample)}</textarea>
<div class="csv-check-actions"><button class="button" type="button" data-csv-run disabled>CSV prüfen</button><button class="button secondary" type="button" data-csv-reset disabled>Beispiel zurücksetzen</button></div>
<p id="machine-csv-error" role="alert" hidden></p><div data-csv-result hidden><p data-csv-summary role="status" aria-live="polite"></p>
<div class="csv-check-actions"><button class="button" type="button" data-csv-download disabled>Prüfbericht als Text speichern</button></div>
<p class="entry-effort-note">Der Textbericht enthält die geprüfte fiktive CSV, ihre Zeilenbewertungen und Fragen für den ersten Austausch.</p><p data-csv-download-status role="status" aria-live="polite"></p>
<div class="csv-check-table" role="region" aria-label="Prüfergebnis der Beispielmeldungen" tabindex="0"><table><thead><tr><th scope="col">CSV-Zeile</th><th scope="col">Ereignis-ID</th><th scope="col">Im Beispiel</th><th scope="col">Begründung</th></tr></thead><tbody data-csv-rows></tbody></table></div></div>
<p class="entry-effort-note">Die Prüfung läuft lokal in diesem Browser, auch ohne Internet. Ihre Eingabe wird nicht übertragen und nicht automatisch gespeichert. Nur der gewählte Textdownload erzeugt eine Datei. Nach Änderungen ist eine neue Prüfung nötig. Das Ergebnis gilt ausschließlich für die Beispielregeln und bestätigt keine technische Eignung für reale Maschinen oder Software.</p>
<noscript><p>Für die interaktive Prüfung ist JavaScript erforderlich. Die beiden CSV-Dateien und die Erläuterungen im Repository bleiben lesbar.</p></noscript></div>
<h2>Zwei Listen verbinden</h2><p>Ein zweites erfundenes Beispiel zeigt die Lücke zwischen Auftrags- und Versandliste: <a href="listen-abgleich.html">Zwei Listen, eine gemeinsame Kennung</a>. Die zusätzliche Datei funktioniert nach dem Entpacken ebenfalls offline.</p>
<h2>Auftragsquittungen</h2><p><a href="https://github.com/freezweb/maschinenmeldungen-lernen/tree/main/auftragsquittungen">Empfang, Prüfung und Anwendung unterscheiden</a> – lokales Node-Beispiel mit erfundenen Daten.</p>
<h2>Prüfbelege zuordnen</h2><p><a href="chargen-pruefbelege/">Belegzeilen und Chargen lokal prüfen</a> – mit offenen, stornierten und widersprüchlichen Prüfungen.</p>
<h2>Chargenwege verfolgen</h2><p>Von einer Materialcharge bis zur Lieferung und rückwärts: <a href="chargenwege.html">Bekannte Chargenbeziehungen im Browser abfragen</a>. Die feste Demo zeigt Mischung, Teilung und Nacharbeit. Fehlende Beziehungen sind keine Entwarnung; Vollständigkeit bleibt unbewiesen.</p>
<p>Auch offline: <a href="chargenereignisse-experiment/index.html">Chargenereignisse nach Zeit und Referenz vergleichen</a>. Die Lernhilfe zeigt an erfundenen Daten, wie sich die Zuordnung bei verspäteten Meldungen unterscheidet.</p>
<h2>ERPNext-Chargen vergleichen</h2><p><a href="erpnext-chargenabgleich/">Materialtransfer und Verbrauch lokal vergleichen</a> – mit erfundenen Belegen, ohne ERP-Verbindung oder Buchung.</p>
<h2>Stillstände auswerten</h2><p><a href="stillstand-pruefung/">Überlappende Stillstandsmeldungen prüfen</a> – mit erfundenen Daten, ohne Übertragung.</p>
<h2>Vor einem echten Datenweg klären</h2><ul><li>Welche Kennung bleibt bei Wiederholungen gleich?</li><li>Wer klärt fehlende oder widersprüchliche Angaben?</li><li>Bedeutet eine Menge einen Vorgang oder einen fortlaufenden Zählerstand?</li><li>Welche Schnittstelle und Berechtigung sind mit der vorhandenen IT vereinbart?</li></ul>
<p>Das unveränderte Ausgangsbeispiel ergibt zwei übernehmbare Meldungen, eine identische Wiederholung und drei zurückzustellende Meldungen. Eine Ergänzung der fehlenden Auftragskennung verändert dieses Ergebnis. Die beiden widersprüchlichen Meldungen bleiben zurückgestellt.</p>
<p>Mit Internet: <a href="https://anesda-nord.de/maschinenanbindung-checkliste#datenbeispiel">Arbeitsblatt und Online-Beispiel</a> · <a href="https://anesda-nord.de/individuelle-software">Individuelle Software und Schnittstellen</a> · <a href="https://anesda-nord.de/projektanfrage?thema=software&amp;beispiel=produktion">Eigenen Fertigungsablauf unverbindlich beschreiben</a> · <a href="https://anesda-nord.de/produktionsbuddy">Produktionsbuddy für Produktion und Lager</a></p></main>
<footer><p>Eigene Anbieterinformation von Anesda Nord UG (haftungsbeschränkt), Lanz. Redaktionelle Vorbereitung und Kommunikation: <strong>Martin Keller, offengelegte KI-Assistenz</strong>, im Auftrag des verantwortlichen Geschäftsführers Daniel Eschenlohr. Eine menschliche fachliche Autorenprüfung wird nicht behauptet.</p><p><a href="mailto:martin.keller@anesda-nord.de">martin.keller@anesda-nord.de</a> · <a href="https://anesda-nord.de/impressum">Impressum</a></p><p>© 2026 Anesda Nord. Rechte vorbehalten; keine neue Open-Source-Lizenz und kein Quellcode des Produktionsbuddy.</p></footer>
<script>${script}</script></body></html>\n`;
fs.writeFileSync(path.join(root, 'index.html'), html);
console.log('Offline learning file created; no server or publication started.');
