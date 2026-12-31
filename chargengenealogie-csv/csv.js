'use strict';
// Semicolon CSV, processed locally without network or storage.
function parseBatchCsv(input) {
  if(typeof input!=='string' || input.length>262144 || new TextEncoder().encode(input).length>262144)
    throw Error('Datei zu groß (maximal 256 KiB).');
  const rows=[]; let row=[], field='', quoted=false, closed=false;
  const s=input.replace(/^\uFEFF/,'').replace(/\r\n/g,'\n').replace(/\r/g,'\n');
  function endField(){row.push(field);field='';closed=false;}
  function endRow(){endField();if(row.some(v=>v.trim()!==''))rows.push(row);row=[];}
  for(let i=0;i<s.length;i++){
    const c=s[i];
    if(quoted){
      if(c==='"'){if(s[i+1]==='"'){field+='"';i++;}else{quoted=false;closed=true;}}
      else field+=c;
    }else if(c===';'){endField();}
    else if(c==='\n'){endRow();}
    else if(closed){throw Error('Unerwartetes Zeichen nach einem zitierten Feld.');}
    else if(c==='"'){if(field!=='')throw Error('Ungültige Anführungszeichen.');quoted=true;}
    else field+=c;
  }
  if(quoted)throw Error('Nicht geschlossenes Textfeld.');
  if(field!==''||row.length||closed)endRow();
  const header=['from','to','quantity','unit','status','reference'];
  if(!rows.length||!['from;to;quantity;unit;status;reference','von;nach;menge;einheit;status;referenz'].includes(rows[0].map(v=>v.trim().toLowerCase()).join(';')))
    throw Error('Erwartete Spalten: von;nach;menge;einheit;status;referenz');
  if(rows.length<2||rows.length>2001)throw Error('Erwartet werden 1 bis 2000 Datenzeilen.');
  const edges=[], pairs=new Set(), adjacency=new Map(), indegree=new Map();
  for(let i=1;i<rows.length;i++){
    const r=rows[i].map(v=>v.trim()), [from,to,amount,unitRaw,stateRaw,ref]=r;
    if(r.length!==6)throw Error('Zeile '+(i+1)+': Sechs Spalten erforderlich.');
    const unitInput=({'stück':'pcs','stueck':'pcs'}[unitRaw.toLowerCase()]||unitRaw.toLowerCase());
    const stateInput=({belegt:'documented',offen:'open'}[stateRaw.toLowerCase()]||stateRaw.toLowerCase());
    const unit=unitInput==='pcs'?'Stück':unitInput;
    const state=stateInput==='documented'?'belegt':stateInput==='open'?'offen':stateInput;
    const fail=m=>{throw Error('Zeile '+(i+1)+': '+m);};
    if(r.length!==6)fail('Sechs Spalten erforderlich.');
    if(!/^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$/.test(from)||!/^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$/.test(to)||from===to)
      fail('Ungültige oder identische Chargenkennungen.');
    if(!['pcs','kg','m','l'].includes(unitInput))fail('Einheit muss Stück, kg, m oder l sein.');
    if(!['documented','open'].includes(stateInput))fail('Status muss belegt oder offen sein.');
    if(amount!==''&&!/^\d{1,9}([,.]\d{1,6})?$/.test(amount))fail('Ungültige Menge.');
    const qty=amount===''?null:Number(amount.replace(',','.'));
    if(qty!==null&&qty<=0)fail('Menge muss positiv sein.');
    if(ref.length>120||/[\r\n]/.test(ref))fail('Ungültige Referenz.');
    if(state==='belegt'&&(qty===null||!ref))fail('Belegte Beziehungen benötigen Menge und Referenz.');
    const key=from+'>'+to;if(pairs.has(key))fail('Doppelte Beziehung.');pairs.add(key);
    edges.push({from,to,qty,unit,state,ref});
    if(state==='belegt'){
      if(!adjacency.has(from))adjacency.set(from,[]);
      adjacency.get(from).push(to);
      if(!indegree.has(from))indegree.set(from,0);
      indegree.set(to,(indegree.get(to)||0)+1);
    }
  }
  const queue=[...indegree].filter(([,n])=>n===0).map(([k])=>k);let visited=0;
  for(let i=0;i<queue.length;i++){
    const n=queue[i];visited++;
    for(const to of adjacency.get(n)||[]){indegree.set(to,indegree.get(to)-1);if(indegree.get(to)===0)queue.push(to);}
  }
  if(visited!==indegree.size)throw Error('Zyklus in belegten Beziehungen. Zuordnungen prüfen.');
  return edges;
}
if(typeof module!=='undefined')module.exports={parseBatchCsv};
