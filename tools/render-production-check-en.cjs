const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const dir = path.join(root, 'produktionsdaten-pruefer');
const normalizeLines = value => value.replace(/\r\n/g, '\n');
let html = normalizeLines(fs.readFileSync(path.join(dir, 'index.html'), 'utf8'));
function replaceOnce(from, to) {
  if (html.split(from).length !== 2) throw Error('Expected exactly one occurrence: ' + from);
  html = html.replace(from, to);
}
replaceOnce('<html lang="de">', '<html lang="en">');
replaceOnce('<link rel="canonical" href="https://anesda-nord.de/downloads/anesda-nord-produktionsdaten-pruefer.html">', '');
replaceOnce('Lokale Prüfung von Auftrags-, Chargen- und Lieferdaten aus drei CSV-Dateien.', 'Check order, batch and delivery data locally from three CSV files.');
replaceOnce('<title>Produktionsdaten lokal prüfen | Anesda Nord</title>', '<title>Check production data locally | Anesda Nord</title>');
const start = html.indexOf('<p class="muted">Anesda Nord');
const end = html.indexOf('</main><script>');
if (start < 0 || end < start) throw Error('Page structure changed');
html = html.slice(0, start) + `
<p class="muted">Anesda Nord · Custom software</p><h1>Check production data locally</h1>
<p><a href="./index.html" lang="de">Deutsch</a></p>
<p>Check whether orders, material uses and deliveries match through unique identifiers. The check runs entirely in this browser. Files are not uploaded or stored.</p>
<section><h2>Example or local CSV files</h2><p>Use UTF-8 files with semicolons and a header row. Keep the German column names shown in the sample files. Maximum 2 MB per file.</p>
<p>Download the fictional sample files as format templates.</p>
<ul><li><a download href="./anesda-nord-beispiel-auftraege.csv">Orders CSV</a></li><li><a download href="./anesda-nord-beispiel-verwendungen.csv">Material uses CSV</a></li><li><a download href="./anesda-nord-beispiel-lieferungen.csv">Deliveries CSV</a></li></ul>
<button id="sample" type="button">Load fictional example</button>
<label>Orders <input id="orders" type="file" accept=".csv,text/csv"></label>
<label>Material uses <input id="uses" type="file" accept=".csv,text/csv"></label>
<label>Deliveries <input id="ships" type="file" accept=".csv,text/csv"></label>
<button id="check" type="button">Check files</button><button id="clear" type="button">Clear data from view</button></section>
<section aria-live="polite"><h2>Check result</h2><div id="result" class="muted">No check yet.</div></section>
<section aria-live="polite"><h2>Delivery quantities by order</h2><p>Delivery totals are compared with the order target in the same unit. Partial deliveries remain open. Decimal points and commas are accepted.</p><div id="balances">No check yet.</div></section>
<section><h2>Inspect relationships</h2><p>After a successful structure check, select a material batch or order. A match only establishes the relationships declared in the files.</p>
<label>Material batch <select id="lot"><option value="">No selection</option></select></label>
<label>Order <select id="order"><option value="">No selection</option></select></label><div id="trace" aria-live="polite"></div></section>
<section><h2>A connection for your workflow?</h2><p>If orders, material batches or deliveries need to move between systems, describe the desired workflow. Start with the systems involved, the data needed and an example using fictional values.</p>
<p><a href="https://anesda-nord.de/projektanfrage?thema=software&amp;utm_source=maschinenmeldungen-lernen&amp;utm_medium=lernwerkzeug&amp;utm_campaign=production-check-en">Enquire about custom software →</a></p>
<p class="muted">Enquiries are voluntary. This checker sends no files or results. Please do not send credentials.</p></section>
<p class="muted">The check does not replace quality approval, inventory checks or verification of data sources. It does not connect to machines or business systems.</p>
` + html.slice(end);
const translations = [
  ['Unerwartetes Zeichen nach einem Anführungszeichen.', 'Unexpected character after a closing quote.'],
  ['Ungültiges Anführungszeichen.', 'Invalid quotation mark.'],
  ['Nicht geschlossenes Anführungszeichen.', 'Unclosed quotation mark.'],
  ['Kopfzeile fehlt.', 'Header row missing.'],
  ['erforderliche oder eindeutige Spalten fehlen.', 'required columns are missing or duplicated.'],
  [' Zeile ', ' row '], ['falsche Spaltenzahl.', 'incorrect column count.'],
  ['Pflichtfeld leer.', 'required field is empty.'], ['doppelte Kennung ', 'duplicate identifier '],
  ['Menge muss eine positive Dezimalzahl mit höchstens 1000 Zeichen sein.', 'quantity must be a positive decimal with at most 1000 characters.'],
  ['keine Datensätze vorhanden.', 'no records found.'],
  ['Verwendung ', 'Material use '], [': Auftrag fehlt.', ': order missing.'],
  [': mehreren Aufträgen zugeordnet.', ': assigned to multiple orders.'],
  ['Lieferung ', 'Delivery '], [': Fertigungslos nicht passend belegt.', ': production lot is not linked to this order.'],
  [': Einheit weicht vom Auftrag ab.', ': unit differs from order.'],
  ['Auftrag ', 'Order '], [': Liefermenge übersteigt die Sollmenge.', ': delivered quantity exceeds target.'],
  ['Zu klären: ', 'To review: '], [' Hinweis(e).', ' issue(s).'],
  ['Bei fehlerhaften Daten ist kein Mengenvergleich möglich.', 'Quantities cannot be compared while data errors remain.'],
  [' geliefert, ', ' delivered, '], [' offen', ' open'], [' (Soll erreicht).', ' (target reached).'],
  ['Struktur und geprüfte Beziehungen passen. ', 'Structure and checked relationships match. '],
  [' Aufträge, ', ' orders, '], [' Verwendungen, ', ' material uses, '], [' Lieferungen.', ' deliveries.'],
  ['Lieferungen sind über das gemeinsame Fertigungslos zugeordnet. Eine genaue Materialmenge je Lieferung ist daraus nicht belegt.', 'Deliveries are linked through the shared production lot. Exact material quantities per delivery are not established.'],
  ['Keine Verwendung oder Lieferung angegeben.', 'No material use or delivery specified.'],
  ['Bitte drei Dateien bis 2 MB auswählen.', 'Select three files of up to 2 MB each.'],
  ['Keine gültige Prüfung.', 'No valid check.'], ['Noch keine Prüfung.', 'No check yet.'],
  ['Keine Auswahl', 'No selection'], ['Fertigungslos ', 'Production lot '], [' von ', ' of ']
];
for (const [from, to] of translations.sort((a,b) => b[0].length-a[0].length)) {
  // Only translate complete or prefix literals in the script, never CSV headers.
  if (!html.includes(from)) throw Error('Missing translation: ' + from);
  html = html.split(from).join(to);
}
const output = path.join(dir, 'index.en.html');
if (process.argv.includes('--check')) {
  if (normalizeLines(fs.readFileSync(output, 'utf8')) !== html) throw Error('English page is stale');
} else fs.writeFileSync(output, html);
