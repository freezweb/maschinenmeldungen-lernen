'use strict';
function fixture(mode) {
  if (!['sequential','overlap'].includes(mode)) throw Error('Unbekanntes Szenario');
  const records=[], truth=[];
  for(let i=1;i<=4;i++){
    const t=mode==='sequential'?i*10:10;
    const inputs=['E'+i];
    if(mode==='overlap' && i===2) inputs.push('E2b');
    for(const id of inputs){records.push({kind:'input',id,machine:'M1',time:t});truth.push([id,'A'+i]);}
    records.push({kind:'output',id:'A'+i,machine:'M1',time:t+1,inputs});
  }
  return {records,truth};
}
function unique(records){
  const events=new Map();
  for(const r of records){
    if(!r || !['input','output'].includes(r.kind) || typeof r.id!=='string' ||
       typeof r.machine!=='string' || !Number.isFinite(r.time) ||
       (r.kind==='output' && (!Array.isArray(r.inputs) || r.inputs.some(x=>typeof x!=='string'))))
      throw Error('Ungültiges Ereignis');
    if(events.has(r.id) && JSON.stringify(events.get(r.id))!==JSON.stringify(r))
      throw Error('Widersprüchliche Ereigniskennung '+r.id);
    events.set(r.id,r);
  }
  return events;
}
function compare(records,truth){
  const events=unique(records), temporal=[], explicit=[], unresolved=[];
  const inputs=[...events.values()].filter(r=>r.kind==='input')
    .sort((a,b)=>a.time-b.time || (a.id<b.id?-1:a.id>b.id?1:0));
  for(const out of events.values()){
    if(out.kind!=='output') continue;
    const prior=inputs.filter(r=>r.machine===out.machine && r.time<=out.time);
    if(prior.length) temporal.push([prior[prior.length-1].id,out.id]);
    for(const id of new Set(out.inputs)){
      const input=events.get(id);
      if(input && input.kind==='input' && input.machine===out.machine) explicit.push([id,out.id]);
      else unresolved.push([id,out.id]);
    }
  }
  const score=edges=>{
    const expected=new Set(truth.map(x=>JSON.stringify(x)));
    const found=new Set(edges.map(x=>JSON.stringify(x)));
    const correct=[...found].filter(x=>expected.has(x)).length;
    return {correct,false:found.size-correct,missing:expected.size-correct,
      precision:found.size?correct/found.size:null,recall:expected.size?correct/expected.size:null};
  };
  return {temporal,explicit,unresolved,duplicates:records.length-events.size,
    timeScore:score(temporal),linkScore:score(explicit)};
}
module.exports={fixture,unique,compare};
