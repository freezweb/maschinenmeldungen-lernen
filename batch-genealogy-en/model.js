'use strict';
// Fictional, explicitly documented relationships only.
const edges = [
  {from:'R-01', to:'M-01', qty:100, state:'belegt'},
  {from:'M-01', to:'H-01', qty:60, state:'belegt'},
  {from:'M-01', to:'H-02', qty:40, state:'belegt'},
  {from:'H-01', to:'B-01', qty:60, state:'belegt'},
  {from:'B-01', to:'F-01', qty:45, state:'belegt'},
  {from:'F-01', to:'L-01', qty:30, state:'belegt'},
  {from:'H-02', to:'F-02', qty:40, state:'belegt'},
  {from:'H-01', to:'F-02', qty:null, state:'offen'}
];
function trace(start, direction) {
  if (!edges.some(e=>e.from===start || e.to===start) || !['vor','zurueck'].includes(direction))
    throw Error('Unknown start or direction');
  const seen=new Set([start]), queue=[start], links=[], unresolved=[];
  while(queue.length) {
    const node=queue.shift();
    for (const edge of edges) {
      const source=direction==='vor'?edge.from:edge.to;
      const target=direction==='vor'?edge.to:edge.from;
      if(source!==node) continue;
      if(edge.state!=='belegt') {
        unresolved.push({...edge});
        continue;
      }
      links.push({...edge});
      if(!seen.has(target)) { seen.add(target); queue.push(target); }
    }
  }
  return {nodes:[...seen],links,unresolved};
}
if(typeof module!=='undefined') module.exports={trace,edges};
if(typeof document!=='undefined') {
  const start=document.getElementById('start'), direction=document.getElementById('direction');
  function render() {
    const r=trace(start.value,direction.value);
    document.getElementById('result').textContent='Documented stations: '+r.nodes.join(', ')+'. Unresolved relationships: '+r.unresolved.length+'.';
    const body=document.getElementById('rows');
    body.replaceChildren(...[...r.links,...r.unresolved].map(e=>{
      const row=document.createElement('tr');
      for(const v of [e.from,e.to,e.qty===null?'unknown':e.qty+' units',e.state==='belegt'?'documented':'unresolved']) {
        const cell=document.createElement('td');cell.textContent=v;row.append(cell);
      }
      return row;
    }));
  }
  start.addEventListener('change',render);direction.addEventListener('change',render);render();
}
