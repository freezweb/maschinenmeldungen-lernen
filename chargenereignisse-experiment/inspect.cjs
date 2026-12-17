'use strict';
// Local, bounded CSV inspection. References are claims, not verified physical links.
function parseCsv(text) {
  if(typeof text!=='string' || text.length>200000) throw Error('Eingabe zu groß (maximal 200.000 Zeichen).');
  text=text.replace(/^\uFEFF/,'');
  const rows=[]; let row=[],field='',quoted=false,closed=false;
  function finishField(){row.push(field);field='';closed=false;}
  function finishRow(){finishField();if(row.some(x=>x.trim())) rows.push(row);row=[];}
  for(let i=0;i<text.length;i++){
    const c=text[i];
    if(quoted){
      if(c==='"'){if(text[i+1]==='"'){field+='"';i++;}else{quoted=false;closed=true;}}
      else field+=c;
    }else if(c==='"' && !field && !closed) quoted=true;
    else if(c===';') finishField();
    else if(c==='\n' || c==='\r'){if(c==='\r' && text[i+1]==='\n') i++;finishRow();}
    else if(closed || c==='"') throw Error('Ungültige CSV-Anführungszeichen.');
    else field+=c;
  }
  if(quoted) throw Error('Nicht geschlossenes CSV-Feld.');
  if(field || closed || row.length) finishRow();
  if(rows.length<2) throw Error('Kopfzeile und mindestens eine Datenzeile erforderlich.');
  if(rows.length>1001) throw Error('Maximal 1.000 Datenzeilen.');
  const header=rows.shift().map(x=>x.trim().toLowerCase());
  if(header.length!==5 || header.join(';')!=='art;kennung;maschine;zeit;eingangskennungen') throw Error('Erwartete Kopfzeile: art;kennung;maschine;zeit;eingangskennungen');
  return rows.map((r,i)=>{
    const n=i+2, [kind,id,machine,time,refs]=r.map(x=>x.trim());
    if(r.length!==5 || !['Eingang','Ausgang'].includes(kind) || !id || !machine || !time ||
       !/^-?\d+(?:\.\d+)?$/.test(time) || !Number.isFinite(Number(time)) ||
       (kind==='Eingang' && refs)) throw Error('Ungültige Datenzeile '+n+'. Zeit als Zahl in einheitlicher Einheit angeben.');
    const inputs=refs?refs.split('|').map(x=>x.trim()):[];
    if(inputs.some(x=>!x)) throw Error('Leere Referenz in Datenzeile '+n+'.');
    return kind==='Eingang'?{kind:'input',id,machine,time:Number(time)}:
      {kind:'output',id,machine,time:Number(time),inputs};
  });
}
function inspectCsv(text){
  const records=parseCsv(text), events=new Map(), links=[], issues=[];
  for(const record of records){
    if(events.has(record.id) && JSON.stringify(events.get(record.id))!==JSON.stringify(record))
      throw Error('Widersprüchliche Ereigniskennung '+record.id);
    events.set(record.id,record);
  }
  for(const out of events.values()){
    if(out.kind!=='output') continue;
    if(!out.inputs.length) issues.push({output:out.id,reason:'Keine Eingangsreferenz angegeben'});
    for(const id of new Set(out.inputs)){
      const input=events.get(id);
      if(!input || input.kind!=='input') issues.push({output:out.id,input:id,reason:'Eingang fehlt'});
      else if(input.machine!==out.machine) issues.push({output:out.id,input:id,reason:'Maschinenkennung weicht ab'});
      else if(input.time>out.time) issues.push({output:out.id,input:id,reason:'Eingang liegt zeitlich nach Ausgang'});
      else links.push([id,out.id]);
    }
  }
  return {rows:records.length,events:events.size,duplicates:records.length-events.size,links,issues};
}
module.exports={parseCsv,inspectCsv};
