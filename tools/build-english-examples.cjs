'use strict';
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8').replace(/\r\n/g, '\n').replace(/^#![^\n]*\n/, '');
const escape = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const modules = {
  handover: 'fertigungsauftrag-uebergabe/core.cjs',
  feedback: 'mehrchargen-rueckmeldung/pruefung.cjs',
  shipment: 'lieferchargen-zuordnung/pruefung.cjs',
  flow: 'produktion-bis-lieferung/pruefung.cjs'
};
const pages = [
  {dir:'fertigungsauftrag-uebergabe', title:'Review production orders before handover',
   intro:'Check a fictional ERP-to-production handover locally. Nothing is sent to machinery or business systems.',
   ids:['handover'], entry:'handover', method:'evaluate',
   hint:'Edit routes, known revisions or orders. The unit and approval codes remain in the original JSON format.',
   extra:'A ready result is a local candidate, not an acknowledgement or machine approval.'},
  {dir:'produktion-bis-lieferung', title:'From production order to delivery batch',
   intro:'Review fictional order, production and delivery relationships locally. No transactions are posted.',
   ids:['handover','feedback','shipment','flow'], entry:'flow', method:'pruefen',
   hint:'The example repeats E-1 and leaves 3,000 g of L-02 unallocated. You can load the complete allocation or edit the JSON.',
   extra:'Mass in grams is separate from the order piece count. A calculated allocation does not prove physical origin.'}
];
const paths = {'node:fs':'empty','../fertigungsauftrag-uebergabe/core.cjs':'handover',
  '../mehrchargen-rueckmeldung/pruefung.cjs':'feedback',
  '../lieferchargen-zuordnung/pruefung.cjs':'shipment'};

function build(page) {
  const factories = page.ids.map(id => {
    const source = read(modules[id]);
    if (/<\/script/i.test(source)) throw Error('Unsafe script boundary');
    return JSON.stringify(id) + ':function(module,require){\n' + source + '\n}';
  }).join(',\n');
  const demo = read(page.dir + '/demo.json').trim();
  const complete = page.entry === 'flow' ? '<button id="complete">Load complete allocation</button>' : '';
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${page.title} | Anesda Nord</title>
<style>body{margin:0;background:#f2f6f7;color:#17303c;font:16px/1.5 system-ui,sans-serif}main{max-width:920px;margin:auto;padding:2rem 1rem}section{background:white;border:1px solid #cbd6da;border-radius:12px;padding:1.2rem;margin:1rem 0}textarea,pre{box-sizing:border-box;width:100%;font:14px/1.5 monospace;white-space:pre-wrap;overflow-wrap:anywhere}textarea{min-height:24rem}button{font:inherit;background:#125776;color:white;border:0;border-radius:6px;padding:.6rem 1rem;margin:.3rem;cursor:pointer}a{color:#125776}:focus-visible{outline:3px solid #c47713;outline-offset:3px}</style>
</head><body><main><p>Anesda Nord · Individual software</p><h1>${page.title}</h1>
<p>${page.intro} <a href="index.html">Deutsch</a></p>
<section><h2>Example input</h2><p>${page.hint} All identifiers are fictional. Field names and codes follow the original German example schema.</p>
<label for="input">JSON data</label><textarea id="input" spellcheck="false">${escape(demo)}</textarea>
<button id="check">Check data</button><button id="reset">Reset example</button>${complete}</section>
<section aria-live="polite"><h2>Result</h2><p id="summary">Not checked yet.</p><details><summary>Detailed result (original JSON schema)</summary><pre id="output"></pre></details></section>
<section><h2>Scope and limitations</h2><p>${page.extra} Real integration requires agreed data contracts, permissions, durable receipts and correction rules.</p>
<p><a href="README.en.md">English guide</a> · <a href="https://github.com/freezweb/maschinenmeldungen-lernen/discussions/3">Public technical discussion</a></p>
<p><a href="https://anesda-nord.de/projektanfrage?lang=en&amp;thema=software&amp;utm_source=${page.entry === 'handover' ? 'maschinenmeldungen-auftrag-en' : 'maschinenmeldungen-lieferung-en'}&amp;utm_medium=lernwerkzeug&amp;utm_campaign=produktionssoftware&amp;utm_content=${page.entry === 'handover' ? 'learning-order-en' : 'learning-delivery-en'}">Describe a real software project voluntarily</a>. No input is transmitted by this example.</p>
<p>Martin Keller communicates as a disclosed AI assistant for Anesda Nord.</p></section>
<script>
const factories={${factories}}, cache={}, paths=${JSON.stringify(paths)};
function load(id){if(id==='empty')return {};if(cache[id])return cache[id].exports;
  if(!factories[id])throw Error('Unknown module');const m={exports:{}};cache[id]=m;
  factories[id](m,name=>load(paths[name]));return m.exports;}
const checkData=load('${page.entry}').${page.method};
const input=document.getElementById('input'), output=document.getElementById('output'), summary=document.getElementById('summary');
const initial=input.value;
function clear(){output.textContent='';summary.textContent='Check the changed input again.';}
input.addEventListener('input',clear);
document.getElementById('reset').onclick=()=>{input.value=initial;clear();};
${page.entry === 'flow' ? "document.getElementById('complete').onclick=()=>{try{const d=JSON.parse(initial);d.lieferungen[1].zuordnungen[1].menge_g=3000;input.value=JSON.stringify(d,null,2);clear();}catch(e){summary.textContent='Example could not be loaded.';}};" : ''}
document.getElementById('check').onclick=()=>{clear();try{
  const r=checkData(JSON.parse(input.value));output.textContent=JSON.stringify(r,null,2);
  ${page.entry === 'flow' ?
    "const open=Object.entries(r.lieferzuordnung.lieferungen).filter(([,v])=>v.nicht_zugeordnet_g>0).map(([k,v])=>k+': '+v.nicht_zugeordnet_g+' g unallocated');summary.textContent=(r.pruefungenOhneOffenePunkte?'No open checks in this sample.':'Open checks remain.')+(open.length?' '+open.join('; '):'')+' No booking was made.';" :
    "const count=s=>r.results.filter(x=>x.state===s).length;summary.textContent=count('bereit')+' local candidate(s), '+count('wiederholung')+' repeat(s), '+count('klaeren')+' requiring review. No handover was sent.';"}
}catch(e){summary.textContent='Input rejected. Check JSON syntax, required fields and example limits.';}};
</script></main></body></html>
`;
}
for(const p of pages){
  const target=path.join(root,p.dir,'index.en.html'), html=build(p);
  if(process.argv.includes('--check')){if(fs.readFileSync(target,'utf8')!==html)throw Error('English page differs: '+p.dir);}
  else fs.writeFileSync(target,html,'utf8');
}
