'use strict'
const fs = require('node:fs')
const path = require('node:path')
const { auswerten } = require('./pruefung.cjs')
const { auftraege, szenarien } = require('./beispiel.cjs')
const html = `<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Fremdvergabe: Teilrückläufe je Auftrag prüfen | Anesda Nord</title>
<style>
body{font:1rem/1.55 system-ui,sans-serif;color:#142b36;background:#f4f7f8;margin:0}
main{max-width:62rem;margin:auto;padding:1.5rem} h1,h2{line-height:1.2}
section,aside{background:white;border:1px solid #c9d7dc;border-radius:.6rem;padding:1rem;margin:1rem 0}
button,select{font:inherit;padding:.45rem .7rem}button:focus-visible,select:focus-visible,a:focus-visible{outline:3px solid #006fa3}
.scroll{overflow:auto}table{width:100%;border-collapse:collapse;text-align:left}th,td{padding:.5rem;border-bottom:1px solid #c9d7dc}
.frei{color:#086334;font-weight:bold}.offen{color:#873c00;font-weight:bold}a{color:#005d86}
</style></head><body><main>
<h1>Fremdvergabe und Teilrücklauf</h1>
<p>Was darf nach der Rückmeldung eines Dienstleisters für den nächsten Arbeitsschritt freigegeben werden? Dieses Offline-Beispiel trennt Versand, Gutmenge und Ausschuss je Auftrag.</p>
<section><h2>Fiktiven Verlauf auswählen</h2>
<label for="scenario">Situation</label> <select id="scenario"></select>
<p id="description" aria-live="polite"></p>
<div class="scroll"><table><thead><tr><th>Auftrag</th><th>Soll</th><th>Versandt</th><th>Gut</th><th>Ausschuss</th><th>Beim Lieferanten</th><th>Offen</th><th>Folgeoperation</th></tr></thead><tbody id="rows"></tbody></table></div></section>
<section><h2>Was die Schnittstelle zurückmelden sollte</h2>
<p>Auftrag, Operation, Lieferant, Ereignis-ID, Gutmenge und Ausschuss müssen zugeordnet sein. Gleiche Ereignis-IDs mit gleichem Inhalt zählen einmal. Widersprüche brauchen Klärung. Ein Storno verweist auf das ursprüngliche Ereignis.</p>
<p>Die Rechnung betrachtet zwei unabhängige Aufträge beim selben Lieferanten. Eine vollständige Gutmenge ohne Ausschuss macht die Folgeoperation im Beispiel rechnerisch frei. Reale Qualitätsfreigaben, Ersatzlieferungen, Lager- und Finanzbuchungen bleiben gesondert zu prüfen.</p></section>
<aside><strong>Nur Lernbeispiel.</strong> Alle Kennungen und Mengen sind erfunden. Keine Verbindung zu ERP, keine Buchung, keine Übertragung von Daten. Keine Betriebsdaten eingeben.
<p>Individuelle Schnittstellen und Software bei <a href="https://anesda-nord.de/individuelle-software">Anesda Nord</a>. Martin Keller kommuniziert als KI-Assistenz.</p><p>Sie möchten Ihre eigene Auftrags- und Chargenzuordnung besprechen? <a href="https://anesda-nord.de/projektanfrage?thema=software&amp;beispiel=produktion&amp;utm_source=maschinenmeldungen-lernen&amp;utm_medium=lernwerkzeug&amp;utm_campaign=fremdvergabe-ruecklauf">Freiwillige Projektanfrage</a>. Bitte keine vertraulichen Betriebsdaten eingeben.</p></aside>
</main><script>
const auswerten = ${auswerten.toString()};
const auftraege = ${JSON.stringify(auftraege)};
const szenarien = ${JSON.stringify(szenarien)};
const select = document.getElementById('scenario');
szenarien.forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s.titel;select.append(o)});
function anzeigen(){
 const s=szenarien[Number(select.value)], result=auswerten(auftraege,s.ereignisse), body=document.getElementById('rows');
 body.replaceChildren();
 for(const r of result){const tr=document.createElement('tr');
  for(const v of [r.id,r.soll,r.versandt,r.gut,r.schlecht,r.beim_lieferant,r.offen,r.folgeoperation==='rechnerisch_frei'?'rechnerisch frei':'gesperrt']){
   const td=document.createElement('td');td.textContent=v;tr.append(td)
  }
  tr.lastChild.className=r.folgeoperation==='rechnerisch_frei'?'frei':'offen';body.append(tr)
 }
 document.getElementById('description').textContent=s.titel+' · '+s.ereignisse.length+' Meldungen im Verlauf';
}
select.addEventListener('change',anzeigen);anzeigen();
</script></body></html>
`
const file = path.join(__dirname, 'index.html')
if (process.argv.includes('--check')) {
  if (fs.readFileSync(file, 'utf8') !== html) throw Error('Browserdatei ist nicht aktuell')
} else fs.writeFileSync(file, html, 'utf8')
