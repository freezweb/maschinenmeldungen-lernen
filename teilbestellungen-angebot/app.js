const angebot={id:'A-1',revision:2,menge:10};
const po=(id,menge,anzahlung='bestaetigt')=>({id,angebot:'A-1',revision:2,menge,anzahlung});
const examples={
  split:[po('B-1',6),po('B-2',4,'offen')],
  duplicate:[po('B-1',6),po('B-1',6)],
  conflict:[po('B-1',6),po('B-1',4)],
  over:[po('B-1',6),po('B-2',5)]
};
const input=document.querySelector('#input'), result=document.querySelector('#result');
function run(){
  try {
    const data=JSON.parse(input.value);
    const r=pruefeTeilbestellungen(data.angebot,data.bestellungen);
    const labels={offen:'Klärung',fertigung_vorschau:'Fertigungsvorschau',anzahlung_offen:'Anzahlung offen'};
    result.textContent=[
      'Restmenge: '+(r.rest===null?'unbekannt':r.rest),
      'Fertigungsvorschau: '+(r.fertigungsVorschau===null?'unbekannt':r.fertigungsVorschau),
      ...r.rows.map(x=>x.id+': '+labels[x.status]+(x.grund?' – '+x.grund:'')+'; Wiederholungen: '+x.wiederholungen),
      ...r.errors.map(x=>'Zeile '+(x.index+1)+': '+x.grund)
    ].join('\n');
  } catch(e) {result.textContent='Eingabe prüfen: '+e.message;}
}
function loadExample(){
  input.value=JSON.stringify({angebot,bestellungen:examples[document.querySelector('#scenario').value]},null,2);
  run();
}
document.querySelector('#scenario').addEventListener('change',loadExample);
document.querySelector('#check').addEventListener('click',run);
loadExample();
