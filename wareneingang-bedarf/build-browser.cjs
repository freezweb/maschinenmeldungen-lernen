const fs = require("node:fs");
const path = require("node:path");
const here = __dirname;
const source = fs.readFileSync(path.join(here,"pruefung.cjs"),"utf8").split('if (typeof module')[0];
const demo = fs.readFileSync(path.join(here,"demo.json"),"utf8").trim();
const html = `<!doctype html>
<html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Wareneingänge auf Bedarfe prüfen – Anesda Nord</title>
<style>
body{font:1rem/1.5 system-ui,sans-serif;max-width:65rem;margin:2rem auto;padding:0 1rem;color:#17283b;background:#f7f9fc}
textarea,pre{box-sizing:border-box;width:100%;padding:1rem;border:1px solid #9aabba;border-radius:.4rem;background:white;font: .9rem/1.4 monospace;white-space:pre-wrap;overflow-wrap:anywhere}
textarea{min-height:23rem}button{padding:.6rem 1rem;margin:.5rem .5rem .5rem 0;cursor:pointer}a{color:#14539b}
</style>
<h1>Wareneingänge auf Bedarfe prüfen</h1>
<p>Fiktives Offline-Beispiel von Anesda Nord. Jede physische Rolle bleibt ein Eingang. Mengen können mehreren Bedarfen zugeordnet werden. Alle Mengen sind ganze Gramm.</p>
<label for="eingabe">JSON-Eingabe</label>
<textarea id="eingabe" spellcheck="false"></textarea>
<button id="pruefen">Lokal prüfen</button><button id="reset">Beispiel zurücksetzen</button>
<h2>Ergebnis</h2><pre id="ausgabe" aria-live="polite">Noch nicht geprüft.</pre>
<p>Offene Mengen bleiben offen. Mehrmengen müssen ausdrücklich angegeben werden. Die Prüfung bucht nichts und überträgt keine Eingaben. Sie modelliert eine Bestellung für ein Material ohne Storno, Retouren oder parallele Buchungen.</p>
<p><a href="https://anesda-nord.de/individuelle-software">Individuelle Software von Anesda Nord</a> · <a href="https://anesda-nord.de/projektanfrage?thema=software&amp;beispiel=produktion&amp;utm_source=maschinenmeldungen-lernen&amp;utm_medium=lernwerkzeug&amp;utm_campaign=wareneingang-bedarf">Projektanfrage</a></p>
<script>
${source}
const beispiel = ${JSON.stringify(demo).replace(/</g,"\\u003c")};
const input = document.getElementById("eingabe"), output = document.getElementById("ausgabe");
input.value = beispiel;
document.getElementById("pruefen").onclick = () => {
  try { output.textContent = JSON.stringify(pruefen(JSON.parse(input.value)),null,2); }
  catch { output.textContent = "Ungültiges JSON."; }
};
document.getElementById("reset").onclick = () => {
  input.value = beispiel; output.textContent = "Noch nicht geprüft.";
};
input.oninput = () => { output.textContent = "Eingabe geändert. Bitte erneut prüfen."; };
</script></html>
`;
fs.writeFileSync(path.join(here,"index.html"),html,"utf8");
