// The shared checker uses the same JSON field names in both languages.
const angebot={id:'A-1',revision:2,menge:10};
const po=(id,menge,anzahlung='bestaetigt')=>({id,angebot:'A-1',revision:2,menge,anzahlung});
const examples={
  split:[po('B-1',6),po('B-2',4,'offen')],
  duplicate:[po('B-1',6),po('B-1',6)],
  conflict:[po('B-1',6),po('B-1',4)],
  over:[po('B-1',6),po('B-2',5)]
};
const reasons={
  'Bestellkennung fehlt':'Missing order identifier',
  'Widersprüchliche Bestellkennung':'Conflicting order identifier',
  'Angebot oder Stand stimmt nicht':'Quotation or revision does not match',
  'Menge oder Anzahlungsstatus ungültig':'Invalid quantity or deposit status',
  'Bestellungen überschreiten die Angebotsmenge':'Orders exceed the quotation quantity',
  'Weitere Bestellungen sind ungeklärt':'Other orders require review'
};
const input=document.querySelector('#input'), result=document.querySelector('#result');
function run(){
  try {
    const data=JSON.parse(input.value);
    const r=pruefeTeilbestellungen(data.angebot,data.bestellungen);
    const labels={offen:'Review required',fertigung_vorschau:'Production preview',anzahlung_offen:'Deposit pending'};
    result.textContent=[
      'Remaining quantity: '+(r.rest===null?'unknown':r.rest),
      'Production preview: '+(r.fertigungsVorschau===null?'unknown':r.fertigungsVorschau),
      ...r.rows.map(x=>x.id+': '+labels[x.status]+(x.grund?' – '+(reasons[x.grund]||'Review required'):'')+'; repetitions: '+x.wiederholungen),
      ...r.errors.map(x=>'Row '+(x.index+1)+': '+(reasons[x.grund]||'Review required'))
    ].join('\n');
  } catch(e) {result.textContent='Check the JSON, quotation and order list.';}
}
function loadExample(){
  input.value=JSON.stringify({angebot,bestellungen:examples[document.querySelector('#scenario').value]},null,2);
  run();
}
document.querySelector('#scenario').addEventListener('change',loadExample);
document.querySelector('#check').addEventListener('click',run);
loadExample();
