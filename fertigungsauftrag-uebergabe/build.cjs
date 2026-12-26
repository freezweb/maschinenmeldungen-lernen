const fs=require('node:fs'),path=require('node:path');
const core=fs.readFileSync(path.join(__dirname,'core.cjs'),'utf8');
const demo=fs.readFileSync(path.join(__dirname,'demo.json'),'utf8').trim();
const escape=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const html='<!doctype html>\n<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+
'<title>Fertigungsauftrag zur Übergabe prüfen | Anesda Nord</title>'+
'<style>body{font:16px/1.5 system-ui,sans-serif;background:#f3f6f7;color:#17303c;margin:0}main{max-width:900px;margin:auto;padding:2rem 1rem}section{background:white;border:1px solid #cbd6da;border-radius:12px;padding:1.2rem;margin:1rem 0}textarea,pre{box-sizing:border-box;width:100%;font:14px/1.5 monospace;white-space:pre-wrap;overflow-wrap:anywhere}textarea{min-height:22rem}button{font:inherit;background:#125776;color:white;border:0;border-radius:6px;padding:.6rem 1rem;margin:.3rem;cursor:pointer}button:disabled{opacity:.5;cursor:default}a{color:#125776}:focus-visible{outline:3px solid #c47713;outline-offset:3px}</style></head>'+
'<body><main><p><a href="index.en.html" lang="en" hreflang="en">English</a></p><p>Anesda Nord · Individuelle Software</p><h1>Fertigungsauftrag zur Übergabe prüfen</h1>'+
'<p>Eine lokale Lernhilfe für die Übergabe vom ERP an eine Fertigungsanwendung. Alle Beispieldaten sind erfunden. Es wird nichts an Maschinen oder Systeme gesendet.</p>'+
'<section><h2>Eingabe</h2><p>Maschinenziele, bekannte Auftragsstände und neue Freigaben als JSON. Ändern Sie beispielsweise die Revision oder die Maschinenkennung.</p>'+
'<label for="input">JSON-Daten</label><textarea id="input" spellcheck="false">'+escape(demo)+'</textarea>'+
'<button id="check">Übergabe prüfen</button><button id="reset">Beispiel zurücksetzen</button></section>'+
'<section aria-live="polite"><h2>Ergebnis</h2><pre id="result">Noch nicht geprüft.</pre>'+
'<button id="save" disabled>Lokale Vorschau speichern</button></section>'+
'<section><h2>Individuelle Schnittstelle</h2><p>Für Ihren Ablauf lassen sich Datenfelder, Freigaben und Empfangsquittungen gesondert klären. Die Vorschau bestätigt keinen Empfang.</p>'+
'<a href="https://anesda-nord.de/projektanfrage?thema=software">Freiwillig Projektanfrage öffnen</a>'+
'<p>Es werden dabei keine Eingabedaten übertragen. Kommunikation: Martin Keller, offengelegte KI-Assistenz von Anesda Nord.</p></section>'+
'<script>'+core+'</script><script>'+
"const input=document.getElementById('input'),out=document.getElementById('result'),save=document.getElementById('save');let checked=null,preview=null;"+
"const initial=input.value;function clear(){checked=null;preview=null;save.disabled=true;out.textContent='Erneute Prüfung erforderlich.';}input.addEventListener('input',clear);"+
"document.getElementById('reset').onclick=()=>{input.value=initial;clear()};"+
"document.getElementById('check').onclick=()=>{clear();try{preview=FertigungsUebergabe.evaluate(JSON.parse(input.value));checked=input.value;out.textContent=JSON.stringify(preview.results,null,2);save.disabled=preview.envelopes.length===0;}catch(e){out.textContent=e.message;}};"+
"save.onclick=()=>{if(!preview||input.value!==checked){clear();return;}const url=URL.createObjectURL(new Blob([JSON.stringify(preview.envelopes,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='fertigungsauftrag-vorschau.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};"+
'</script></main></body></html>\n';
const target=path.join(__dirname,'index.html');
if(process.argv.includes('--check')){if(fs.readFileSync(target,'utf8')!==html)throw Error('Browserdatei stimmt nicht mit Quellen überein.');}
else fs.writeFileSync(target,html,'utf8');
