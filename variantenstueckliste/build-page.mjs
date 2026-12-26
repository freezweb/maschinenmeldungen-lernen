import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const file = name => fileURLToPath(new URL(name, import.meta.url));
const source = readFileSync(file('./varianten.mjs'), 'utf8');
if (!source.includes('export function preview(') || source.includes('</script')) throw Error('Unexpected source');
const html = `<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Variantenstücklisten prüfen · Anesda Nord</title>
<style>
body{font:1rem/1.55 system-ui,sans-serif;color:#182b3a;background:#f4f7fa;margin:0}
main{max-width:52rem;margin:auto;padding:1.5rem}h1,h2{line-height:1.2}
section{background:white;border:1px solid #cbd6df;border-radius:.6rem;padding:1rem;margin:1rem 0}
label{display:inline-block;margin:.4rem 1rem .4rem 0}select,button{font:inherit;padding:.45rem;border:1px solid #667b8a;border-radius:.3rem}
button{background:#174f72;color:white;cursor:pointer}table{border-collapse:collapse;width:100%;overflow-wrap:anywhere}
th,td{text-align:left;padding:.45rem;border-bottom:1px solid #d6dfe6}caption{text-align:left;font-weight:bold}
small{color:#405466}a{color:#124e79}:focus-visible{outline:3px solid #d08600;outline-offset:2px}
</style></head><body><main>
<p>Anesda Nord · Lernhilfe für die Fertigung</p>
<h1>Variantenstücklisten vergleichen</h1>
<p>Ein erfundener Rahmenauftrag zeigt, wie Farbe und Größe die Materialauswahl und Mengen verändern. Die Vorschau bucht nichts und gibt keine Fertigung frei.</p>
<section><h2>Variante auswählen</h2>
<label>Farbe <select id="colour"><option value="blau">Blau</option><option value="rot" selected>Rot</option></select></label>
<label>Größe <select id="size"><option value="S">Klein</option><option value="L" selected>Groß</option></select></label>
<p>Verglichen wird zunächst mit der kleinen blauen Variante. Sie können den aktuellen Stand als Vergleich übernehmen.</p>
<button id="baseline" type="button">Als Vergleich übernehmen</button></section>
<section aria-live="polite"><h2>Materialvorschau</h2>
<table><caption>Aktuelle Stückliste</caption><thead><tr><th>Material</th><th>Menge</th><th>Einheit</th></tr></thead><tbody id="rows"></tbody></table>
<h2>Änderungen zum Vergleich</h2><p id="changes"></p></section>
<p><small>Alle Daten sind erfunden. Die Berechnung läuft lokal im Browser. Es besteht keine Verbindung zu ERP oder Maschinen.</small></p>
<p><a href="https://anesda-nord.de/projektanfrage?thema=software&amp;beispiel=produktion&amp;utm_source=maschinenmeldungen-lernen&amp;utm_medium=lernwerkzeug&amp;utm_campaign=produktionssoftware&amp;utm_content=learning-cta-variantenstueckliste">Variantenstücklisten und Fertigungsdaten unverbindlich besprechen</a> · Bitte keine vertraulichen Betriebsdaten eingeben.</p>
</main><script>
${source.replace('export function preview(', 'function preview(')}
const template = {id:'B-RAHMEN',rows:[
 {id:'profil',item:'Profil Standard',unit:'m',qty:'1.2',rules:[{when:{size:'L'},item:'Profil lang',qty:'1.8'}]},
 {id:'deckung',item:'Abdeckung blau',unit:'Stück',qty:'1',rules:[{when:{colour:'rot'},item:'Abdeckung rot'}]},
 {id:'verstaerkung',item:'Verstärkung',unit:'Stück',qty:'2',when:{size:'L'}}
]};
const element = id => document.getElementById(id);
let baseline = preview(template,[{id:'V',attributes:{colour:'blau',size:'S'}}])[0].rows;
let current;
const describe = row => row.item + ' · ' + row.qty.replace('.',',') + ' ' + row.unit;
function render(){
 current = preview(template,[{id:'V',attributes:{colour:element('colour').value,size:element('size').value}}],{V:baseline})[0];
 const table = element('rows'); table.replaceChildren();
 for(const row of current.rows){
   const tr = document.createElement('tr');
   for(const value of [row.item,row.qty.replace('.',','),row.unit]){
     const td = document.createElement('td'); td.textContent=value; tr.append(td);
   }
   table.append(tr);
 }
 element('changes').textContent = current.changes.length ? current.changes.map(c =>
   c.type==='added' ? 'Hinzugefügt: '+describe(c.after) :
   c.type==='removed' ? 'Entfernt: '+describe(c.before) :
   'Geändert: '+describe(c.before)+' → '+describe(c.after)).join('; ') : 'Keine Änderungen.';
}
element('colour').addEventListener('change',render);
element('size').addEventListener('change',render);
element('baseline').addEventListener('click',()=>{baseline=current.rows;render();});
render();
</script></body></html>
`;
if (process.argv.includes('--check')) {
  if (readFileSync(file('./index.html'),'utf8') !== html) throw Error('Generated page differs');
} else writeFileSync(file('./index.html'), html);
