(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports) module.exports=api;
  else root.PruefchargenCsv=api;
})(globalThis,function(){
  'use strict';
  const header=['source','report','order','lot','operation','drawing','revision','verdict'];
  const limit=1024*1024;
  function parse(text){
    if(typeof text!=='string'||new TextEncoder().encode(text).length>limit)
      throw Error('CSV fehlt oder ist größer als 1 MiB');
    text=text.replace(/^\uFEFF/,'');
    const records=[];let row=[],cell='',quoted=false,closed=false,started=false;
    function field(){row.push(cell);cell='';closed=false;started=false;}
    function record(){field();records.push(row);row=[];if(records.length>20001)throw Error('Zu viele CSV-Zeilen');}
    for(let i=0;i<text.length;i++){
      const c=text[i];
      if(quoted){
        if(c==='"'){
          if(text[i+1]==='"'){cell+='"';i++;}
          else{quoted=false;closed=true;}
        }else cell+=c;
      }else if(c===';'){field();}
      else if(c==='\n'||c==='\r'){
        if(c==='\r'&&text[i+1]==='\n')i++;
        record();
      }else if(c==='"'){
        if(started||closed)throw Error('Ungültige CSV-Anführungszeichen');
        quoted=true;started=true;
      }else{
        if(closed)throw Error('Unerwartetes Zeichen nach CSV-Feld');
        cell+=c;started=true;
      }
    }
    if(quoted)throw Error('CSV-Anführungszeichen nicht geschlossen');
    if(started||closed||row.length||cell.length)record();
    if(!records.length||records[0].length!==header.length||
       !header.every((k,i)=>records[0][i]===k))throw Error('CSV-Kopf entspricht nicht der Vorlage');
    if(records.length<2)throw Error('Keine Berichte in der CSV');
    const data={machine:[],erp:[]};
    for(const values of records.slice(1)){
      if(values.length!==header.length)throw Error('Falsche Spaltenzahl');
      const [source,report,order,lot,operation,drawing,revision,verdict]=values;
      if(!['machine','erp'].includes(source)||!/^[1-9][0-9]*$/.test(revision)||
         !Number.isSafeInteger(Number(revision))||!['pass','fail','hold'].includes(verdict))
        throw Error('Quelle, Revision oder Prüfergebnis ungültig');
      if([report,order,lot,operation,drawing].some(s=>!s||s.length>100||s.trim()!==s||/[\x00-\x1f]/.test(s)))
        throw Error('Kennung oder Zeichnungsstand ungültig');
      data[source].push({report,order,lot,operation,drawing,revision:Number(revision),verdict});
      if(data[source].length>10000)throw Error('Zu viele Berichte je Quelle');
    }
    return data;
  }
  return {parse,limit};
});
