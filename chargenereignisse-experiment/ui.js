const mode=document.getElementById('mode'), missing=document.getElementById('missing'),
  replay=document.getElementById('replay'), conflict=document.getElementById('conflict'),
  rows=document.getElementById('rows'), result=document.getElementById('result');
const percent=x=>x===null?'nicht definiert':(100*x).toFixed(1).replace('.',',')+' %';
const pairs=x=>x.map(([a,b])=>a+' → '+b).join(', ')||'keine';
function render(){
  const data=fixture(mode.value);
  let records=data.records.map(r=>({...r}));
  if(missing.checked) records=records.filter(r=>r.id!=='E2');
  const first=records.find(r=>r.kind==='input');
  if(replay.checked) records.push({...first});
  if(conflict.checked) records.push({...first,time:first.time+99});
  rows.textContent=records.map(r=>r.kind==='input'
    ?r.id+' · Eingang · '+r.machine+' · t='+r.time
    :r.id+' · Ausgang · '+r.machine+' · t='+r.time+' · Referenzen '+r.inputs.join(', ')).join('\n');
  try{
    const c=compare(records,data.truth);
    const line=(label,s)=>label+'\nRichtige Kanten: '+s.correct+' · Falsche: '+s.false+
      ' · Fehlende: '+s.missing+'\nPräzision: '+percent(s.precision)+' · Recall: '+percent(s.recall);
    result.textContent=line('Zeitzuordnung',c.timeScore)+'\n'+pairs(c.temporal)+'\n\n'+
      line('Explizite Referenzen',c.linkScore)+'\n'+pairs(c.explicit)+
      '\nOffene Referenzen: '+pairs(c.unresolved)+'\nIdentische Wiederholungen: '+c.duplicates;
  }catch(e){result.textContent='Prüfung abgewiesen. '+e.message;}
}
for(const el of [mode,missing,replay,conflict]) el.addEventListener('change',render);
document.getElementById('reset').addEventListener('click',()=>{
  mode.value='overlap';missing.checked=false;replay.checked=false;conflict.checked=false;render();
});
render();
const csv=document.getElementById('csv'), csvResult=document.getElementById('csv-result');
document.getElementById('inspect').addEventListener('click',()=>{
  try{
    const r=inspectCsv(csv.value);
    csvResult.textContent='Zeilen: '+r.rows+' · Eindeutige Ereignisse: '+r.events+
      ' · Identische Wiederholungen: '+r.duplicates+'\nKonsistente Referenzen: '+r.links.length+
      '\n'+r.links.map(([a,b])=>a+' → '+b).join('\n')+'\nOffene Prüfungen: '+r.issues.length+
      '\n'+r.issues.map(x=>x.output+(x.input?' / '+x.input:'')+' · '+x.reason).join('\n')+
      '\nKein Nachweis tatsächlicher Materialbewegungen.';
  }catch(e){csvResult.textContent='Prüfung abgewiesen. '+e.message;}
});
document.getElementById('clear-csv').addEventListener('click',()=>{csv.value='';csvResult.textContent='';});
