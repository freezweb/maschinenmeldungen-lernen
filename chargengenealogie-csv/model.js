'use strict';
const edges=[
  {
    "to": "M-01",
    "qty": 100,
    "unit": "Stück",
    "state": "belegt",
    "ref": "DEMO-01",
    "from": "R-01"
  },
  {
    "to": "H-01",
    "qty": 60,
    "unit": "Stück",
    "state": "belegt",
    "ref": "DEMO-02",
    "from": "M-01"
  },
  {
    "to": "H-02",
    "qty": 40,
    "unit": "Stück",
    "state": "belegt",
    "ref": "DEMO-03",
    "from": "M-01"
  },
  {
    "to": "B-01",
    "qty": 60,
    "unit": "Stück",
    "state": "belegt",
    "ref": "DEMO-04",
    "from": "H-01"
  },
  {
    "to": "F-01",
    "qty": 45,
    "unit": "Stück",
    "state": "belegt",
    "ref": "DEMO-05",
    "from": "B-01"
  },
  {
    "to": "L-01",
    "qty": 30,
    "unit": "Stück",
    "state": "belegt",
    "ref": "DEMO-06",
    "from": "F-01"
  },
  {
    "to": "F-02",
    "qty": 40,
    "unit": "Stück",
    "state": "belegt",
    "ref": "DEMO-07",
    "from": "H-02"
  },
  {
    "to": "F-02",
    "qty": null,
    "unit": "Stück",
    "state": "offen",
    "ref": "",
    "from": "H-01"
  }
];
function trace(start,direction,data=edges){
  if(!data.some(e=>e.from===start||e.to===start)||!['vor','zurueck'].includes(direction))
    throw Error('Unbekannte Startcharge oder Richtung');
  const seen=new Set([start]),queue=[start],links=[],unresolved=[];
  for(let i=0;i<queue.length;i++){
    const node=queue[i];
    for(const edge of data){
      const source=direction==='vor'?edge.from:edge.to;
      const target=direction==='vor'?edge.to:edge.from;
      if(source!==node)continue;
      if(edge.state!=='belegt'){unresolved.push({...edge});continue;}
      links.push({...edge});
      if(!seen.has(target)){seen.add(target);queue.push(target);}
    }
  }
  return {nodes:[...seen],links,unresolved};
}
if(typeof module!=='undefined')module.exports={trace,edges};
if(typeof document!=='undefined'){
  const start=document.getElementById('start'),direction=document.getElementById('direction');
  const file=document.getElementById('csv-file'),input=document.getElementById('csv-text');
  const message=document.getElementById('csv-message');let data=edges,reportSource='fictional-example';
  function render(){
    const r=trace(start.value,direction.value,data);
    document.getElementById('result').textContent='Als belegt markierte Stationen: '+r.nodes.join(', ')+'. Offene Beziehungen: '+r.unresolved.length+'.';
    const body=document.getElementById('rows');
    body.replaceChildren(...[...r.links,...r.unresolved].map(e=>{
      const row=document.createElement('tr');
      for(const v of [e.from,e.to,e.qty===null?'ungeklärt':e.qty+' '+(e.unit==='Stück'?'Stück':(e.unit||'Stück')),(e.state==='belegt'?'belegt':'offen'),e.ref||'–']){
        const cell=document.createElement('td');cell.textContent=v;row.append(cell);
      }
      return row;
    }));
  }
  function selectData(next,preferred){
    data=next;const nodes=[...new Set(data.flatMap(e=>[e.from,e.to]))];
    start.replaceChildren(...nodes.map(n=>{const o=document.createElement('option');o.value=n;o.textContent=n;return o;}));
    if(nodes.includes(preferred))start.value=preferred;
    render();
  }
  document.getElementById('csv-apply').addEventListener('click',()=>{
    try{const parsed=parseBatchCsv(input.value);selectData(parsed,start.value);reportSource='local-csv';
      const checks=compareDocumentedQuantities(parsed);
      const labels={mixed:'verschiedene Einheiten, kein Vergleich',exceeds:'Ausgang größer als Eingang',
        equal:'gleiche Mengen',remaining:'Eingang größer als Ausgang'};
      const details=checks.slice(0,20).map(c=>c.node+': '+labels[c.status]+
        (c.quantity!==undefined?' ('+c.quantity+' '+c.unit+')':''));
      message.textContent=parsed.length+' Beziehungen lokal geladen. Referenzen stammen aus der CSV.'+
        '\n'+(details.length?details.join('\n'):'Keine vergleichbare Zwischencharge.')+
        (checks.length>20?'\nWeitere Prüfungen: '+(checks.length-20):'')+
        '\nOffene Beziehungen werden beim Mengenvergleich ausgelassen.';
    }catch(e){message.textContent=e.message+' Die bisherigen Daten bleiben aktiv.';}
  });
  file.addEventListener('change',async()=>{
    const f=file.files[0];if(!f)return;
    try{if(f.size>262144)throw Error('Datei zu groß (maximal 256 KiB).');
      const value=await f.text();input.value=value;
      message.textContent='Datei lokal gelesen. Mit CSV prüfen übernehmen.';
    }catch(e){message.textContent=e.message;}
  });
  document.getElementById('csv-reset').addEventListener('click',()=>{
    input.value='';file.value='';selectData(edges,'L-01');reportSource='fictional-example';message.textContent='Fiktives Beispiel wiederhergestellt.';
  });
  document.getElementById('trace-report').addEventListener('click',()=>{
    try {
      const report=makeTraceReport(start.value,direction.value,data,trace,compareDocumentedQuantities,reportSource,new Date().toISOString());
      const blob=new Blob([JSON.stringify(report,null,2)+'\n'],{type:'application/json'});
      const url=URL.createObjectURL(blob), link=document.createElement('a');
      link.href=url;link.download='chargenbericht.json';document.body.append(link);link.click();link.remove();
      setTimeout(()=>URL.revokeObjectURL(url),1000);
    } catch(e) {message.textContent='Bericht konnte nicht erstellt werden: '+e.message;}
  });
  start.addEventListener('change',render);direction.addEventListener('change',render);render();
}
