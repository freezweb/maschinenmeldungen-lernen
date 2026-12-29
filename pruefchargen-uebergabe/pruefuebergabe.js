(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports) module.exports=api;
  else root.Pruefuebergabe=api;
})(globalThis,function(){
  'use strict';
  const fields=['order','lot','operation','drawing','verdict'];
  const valid=s=>typeof s==='string'&&s.length>0&&s.length<=100&&s.trim()===s&&!/[\x00-\x1f]/.test(s);
  function collect(rows){
    if(!Array.isArray(rows)||rows.length>10000) throw Error('Berichtsliste fehlt oder ist zu groß');
    const groups=new Map();
    for(const r of rows){
      if(!r||!['report',...fields].every(k=>valid(r[k]))||
         !Number.isSafeInteger(r.revision)||r.revision<1||
         !['pass','fail','hold'].includes(r.verdict)) throw Error('Ungültiger Prüfbericht');
      if(!groups.has(r.report)) groups.set(r.report,{versions:new Map(),duplicates:0,conflict:false});
      const g=groups.get(r.report),previous=g.versions.get(r.revision);
      if(previous){
        if(fields.every(k=>previous[k]===r[k])) g.duplicates++;
        else g.conflict=true;
      }else g.versions.set(r.revision,r);
    }
    return groups;
  }
  function latest(g){
    if(!g) return {issue:'Bericht fehlt'};
    if(g.conflict) return {issue:'Widerspruch innerhalb einer Revision'};
    const versions=[...g.versions.keys()].sort((a,b)=>a-b);
    if(versions.some((v,i)=>v!==i+1)) return {issue:'Revisionsfolge unvollständig'};
    const rows=versions.map(v=>g.versions.get(v));
    if(rows.some(r=>['order','lot','operation'].some(k=>r[k]!==rows[0][k])))
      return {issue:'Zuordnung wechselt innerhalb der Berichtsfolge'};
    return {row:rows.at(-1),duplicates:g.duplicates};
  }
  function check(input){
    if(!input) throw Error('Eingabe fehlt');
    const machine=collect(input.machine),erp=collect(input.erp);
    return [...new Set([...machine.keys(),...erp.keys()])].sort().map(report=>{
      const a=latest(machine.get(report)),b=latest(erp.get(report)),issues=[];
      if(a.issue) issues.push('Prüfplatz: '+a.issue);
      if(b.issue) issues.push('ERP: '+b.issue);
      if(a.row&&b.row){
        if(a.row.revision!==b.row.revision) issues.push('Revision verschieden');
        for(const k of fields) if(a.row[k]!==b.row[k]) issues.push('Feld verschieden: '+k);
      }
      return {report,status:issues.length?'Klärung':'Daten übereinstimmend',
        issues,inspection:a.row||null,erp:b.row||null,
        duplicates:{inspection:a.duplicates||0,erp:b.duplicates||0}};
    });
  }
  return {check};
});
