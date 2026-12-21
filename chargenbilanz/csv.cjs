'use strict';
// © 2026 Anesda Nord UG (haftungsbeschränkt). Siehe ../NOTICE.md.
// Semikolon-CSV für erfundene Beispiele. Die fachliche Prüfung erfolgt anschließend.
const HEADER=['typ','id','art','einheit','folge','vorgang','richtung','charge','menge','ausschuss'];
function fail(){const e=new Error('csv_ungueltig');e.code='csv_ungueltig';throw e;}
function fields(line){
  const result=[];let i=0;
  while(true){
    let value='';
    if(line[i]==='"'){
      i++;let closed=false;
      while(i<line.length){
        if(line[i]!=='"'){value+=line[i++];continue;}
        if(line[i+1]==='"'){value+='"';i+=2;continue;}
        i++;closed=true;break;
      }
      if(!closed || (i<line.length && line[i]!==';'))fail();
    }else{
      while(i<line.length && line[i]!==';'){
        if(line[i]==='"')fail();
        value+=line[i++];
      }
    }
    result.push(value);
    if(i===line.length)break;
    i++;
  }
  return result;
}
function amount(s){
  // Genau ein Dezimaltrennzeichen, keine Tausendertrennzeichen oder Rundung.
  if(!/^(0|[1-9][0-9]{0,8})(?:[.,][0-9]{1,3})?$/.test(s))fail();
  return s.replace(',','.');
}
function parseCsv(text){
  if(typeof text!=='string' || new TextEncoder().encode(text).length>131072)fail();
  const lines=text.replace(/^\uFEFF/,'').split(/\r\n|\n|\r/);
  if(lines[lines.length-1]==='')lines.pop();
  if(lines.length<2 || lines.length>2001)fail();
  const header=fields(lines.shift());
  if(header.length!==HEADER.length || !header.every((v,i)=>v===HEADER[i]))fail();
  const chargen=[],vorgaenge=[],moves=[];
  const only=(row,allowed)=>{for(const k of HEADER)if(!allowed.includes(k)&&row[k]!=='')fail();};
  for(const line of lines){
    const values=fields(line);
    if(values.length!==HEADER.length)fail();
    const row=Object.fromEntries(HEADER.map((k,i)=>[k,values[i]]));
    if(row.typ==='charge'){
      only(row,['typ','id','art','einheit']);
      chargen.push({id:row.id,art:row.art,einheit:row.einheit});
    }else if(row.typ==='vorgang'){
      only(row,['typ','id','art','folge','ausschuss']);
      if(!/^[1-9][0-9]{0,5}$/.test(row.folge) || Number(row.folge)>100000)fail();
      vorgaenge.push({id:row.id,folge:Number(row.folge),art:row.art,eingang:[],ausgang:[],ausschuss:amount(row.ausschuss)});
    }else if(row.typ==='bewegung'){
      only(row,['typ','vorgang','richtung','charge','menge']);
      if(!['eingang','ausgang'].includes(row.richtung))fail();
      moves.push({vorgang:row.vorgang,richtung:row.richtung,charge:row.charge,menge:amount(row.menge)});
    }else fail();
  }
  if(chargen.length>200 || vorgaenge.length>200)fail();
  const index=new Map(vorgaenge.map(v=>[v.id,v]));
  if(index.size!==vorgaenge.length)fail();
  for(const m of moves){
    const v=index.get(m.vorgang);
    if(!v || v[m.richtung].length>=200)fail();
    v[m.richtung].push({charge:m.charge,menge:m.menge});
  }
  return {kind:'HYPOTHETISCH',chargen,vorgaenge};
}
module.exports={parseCsv};
