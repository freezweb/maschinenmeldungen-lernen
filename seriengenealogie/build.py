"""Erzeugt die statische Lernseite aus derselben Prüffunktion wie die CLI."""
import html
import json
from pathlib import Path
from pruefung import genealogy

root = Path(__file__).parent
events = json.loads((root / "demo.json").read_text(encoding="utf-8"))
bad = [dict(e) for e in events]
bad[2]["previous"] = "S-102"
scenarios = [
    ("Nach Fertigung", events[:2]),
    ("Nach Austausch", events),
    ("Falsche Austauschmeldung", bad),
]
options, panels = [], []
for i, (label, data) in enumerate(scenarios):
    options.append(f'<option value="{i}">{html.escape(label)}</option>')
    try:
        result = genealogy(data)
        rows = "".join(
            "<tr>" + "".join(f"<td>{html.escape(row[k])}</td>" for k in ("unit", "slot", "component")) + "</tr>"
            for row in result["current"]
        )
        content = "<table><thead><tr><th>Maschine</th><th>Einbauplatz</th><th>Bauteil</th></tr></thead><tbody>" + rows + "</tbody></table>"
    except ValueError as error:
        content = "<p><strong>Zuordnung prüfen</strong> " + html.escape(str(error)) + "</p>"
    raw = html.escape(json.dumps(data, ensure_ascii=False, indent=2))
    panels.append(f'<section id="case{i}">{content}<details><summary>Meldungen anzeigen</summary><pre>{raw}</pre></details></section>')

page = """<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Seriennummern je Maschine zuordnen</title>
<style>
body{font:1rem/1.6 system-ui,sans-serif;max-width:48rem;margin:auto;padding:1.5rem;color:#17263a;background:#fff}
table{border-collapse:collapse;width:100%}td,th{border:1px solid #bac7d5;text-align:left;padding:.5rem}
select{font:inherit;padding:.4rem;max-width:100%}pre{overflow:auto;background:#edf2f7;padding:1rem}
a{color:#1454a0}section{margin:1rem 0}summary{cursor:pointer}
</style></head><body>
<p>Offline-Lernbeispiel · erfundene Daten</p>
<h1>Seriennummern je Maschine zuordnen</h1>
<p>Zwei Maschinen entstehen im selben Fertigungsauftrag. Später wird ein Motor ausgetauscht.
Die Meldungen müssen zum richtigen Gerät und Einbauplatz passen.</p>
<label for="scenario">Situation auswählen</label>
<select id="scenario">OPTIONS</select>
PANELS
<p>Die lokale Prüfung erhält auch frühere Zuordnungen. Sie prüft ausschließlich die
gelieferten Meldungen und erzeugt keine ERP-Buchungen.</p>
<p>Individuelle Produktionssoftware von Anesda Nord ·
<a href="https://anesda-nord.de/projektanfrage?thema=software&amp;beispiel=produktion&amp;utm_source=maschinenmeldungen-lernen&amp;utm_medium=lernwerkzeug&amp;utm_campaign=seriengenealogie">Projektanfrage</a></p>
<script>
const select=document.getElementById('scenario');
function show(){for(let i=0;i<3;i++)document.getElementById('case'+i).hidden=String(i)!==select.value;}
select.addEventListener('change',show);show();
</script></body></html>
"""
(root / "index.html").write_text(page.replace("OPTIONS", "".join(options)).replace("PANELS", "\n".join(panels)), encoding="utf-8")
