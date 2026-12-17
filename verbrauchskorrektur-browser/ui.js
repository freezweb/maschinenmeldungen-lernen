const scenario=document.getElementById('scenario'),records=document.getElementById('records'),result=document.getElementById('result');
function fixtureFor(mode){
  const d=JSON.parse(JSON.stringify(demo));
  if(mode==='original')d.corrections=[];
  if(mode==='replay')d.corrections.push({...d.corrections[0]});
  if(mode==='conflict')d.corrections.push({...d.corrections[0],qty:29801});
  if(mode==='missing')d.corrections.push({id:'K-4',replaces:'unbekannt',qty:1});
  return d;
}
function render(){
  const data=fixtureFor(scenario.value);
  records.textContent=data.events.map(e=>e.id+' · '+e.type+' · '+e.qty+' g'+(e.order?' · '+e.order:'')).join('\n')+
    '\n\n'+data.corrections.map(c=>c.id+' ersetzt '+c.replaces+' → '+(c.qty===null?'Storno':c.qty+' g')).join('\n');
  try{
    const r=pruefe(data),before=r.original.pools[0],after=r.effective.pools[0];
    result.textContent='Ursprünglicher Verbrauch: '+before.consumed+' g\nWirksamer Verbrauch: '+after.consumed+
      ' g\nWirksamer Rest: '+after.remaining+' g\n\n'+r.audit.map(a=>a.originalId+' → '+a.chain.map(c=>c.id).join(' → ')+
      ' · '+(a.effectiveQty===null?'storniert':a.effectiveQty+' g')).join('\n');
  }catch(e){result.textContent='Prüfung abgewiesen. '+e.message;}
}
scenario.addEventListener('change',render);
document.getElementById('reset').addEventListener('click',()=>{scenario.value='corrected';render();});
render();
