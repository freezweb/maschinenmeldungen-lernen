(function(root,factory){
  const api=factory(typeof module==='object'&&module.exports
    ? require('../csv-fertigungsereignisse/pruefung.cjs').parseCsv : root.FertigungsCsvParser.parseCsv);
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.FertigungsCsvUebernahme=api;
})(globalThis,function(parseCsv){
  'use strict';
  const fields=['orderId','revision','machineId','itemId','drawingRevision','materialLot','quantity','unit','status'];
  function inspect(text){
    const rows=parseCsv(text);
    if(rows.length<2)throw Error('Kopfzeile und mindestens eine Datenzeile erforderlich.');
    if(rows[0].some(h=>!h.trim())||new Set(rows[0]).size!==rows[0].length)
      throw Error('Spaltennamen müssen eindeutig und ausgefüllt sein.');
    return {headers:rows[0],rows:rows.slice(1)};
  }
  function convert(text,mapping){
    const {headers,rows}=inspect(text);
    const indices=fields.map(f=>mapping[f]);
    if(indices.some(i=>!Number.isInteger(i)||i<0||i>=headers.length)||new Set(indices).size!==fields.length)
      throw Error('Jedes Feld benötigt eine eigene Quellspalte.');
    return rows.map((row,n)=>{
      if(row.length!==headers.length)throw Error('Ungültige Spaltenzahl in Datensatz '+(n+2)+'.');
      const o=Object.fromEntries(fields.map((f,i)=>[f,row[indices[i]]]));
      for(const f of ['orderId','machineId','itemId','drawingRevision','materialLot'])
        if(!/^[A-Z0-9][A-Z0-9_-]{0,63}$/.test(o[f]))throw Error('Ungültige Kennung in Datensatz '+(n+2)+'.');
      for(const f of ['revision','quantity']){
        if(!/^[1-9]\d*$/.test(o[f])||!Number.isSafeInteger(Number(o[f])))
          throw Error('Ungültige Zahl in Datensatz '+(n+2)+'.');
        o[f]=Number(o[f]);
      }
      if(o.unit!=='Stueck'||o.status!=='freigegeben')
        throw Error('Einheit oder Freigabestatus in Datensatz '+(n+2)+' muss geprüft werden.');
      return o;
    });
  }
  return {fields,inspect,convert};
});
