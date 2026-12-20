'use strict';
// © 2026 Anesda Nord UG (haftungsbeschränkt). Regeln aus dem Browser-Prüfer.
const schema={orders:['auftrag','artikel','sollmenge','einheit','arbeitsgang'],uses:['ereignis','auftrag','fertigungslos','materialcharge','menge','einheit'],ships:['lieferung','auftrag','fertigungslos','menge','einheit']};
function parseCsv(input){
 const s=input.replace(/^\uFEFF/,'');let rows=[],row=[],field='',quoted=false,closed=false;
 function push(){row.push(field);field='';closed=false;}
 function line(){push();if(row.some(v=>v!==''))rows.push(row);row=[];}
 for(let i=0;i<s.length;i++){let c=s[i];
  if(quoted){if(c==='"'){if(s[i+1]==='"'){field+='"';i++;}else{quoted=false;closed=true;}}else field+=c;continue;}
  if(c===';' ){push();continue;}if(c==='\n'||c==='\r'){if(c==='\r'&&s[i+1]==='\n')i++;line();continue;}
  if(closed)throw Error('Unerwartetes Zeichen nach einem Anführungszeichen.');
  if(c==='"'){if(field!=='')throw Error('Ungültiges Anführungszeichen.');quoted=true;}else field+=c;
 }
 if(quoted)throw Error('Nicht geschlossenes Anführungszeichen.');if(field!==''||row.length||closed)line();return rows;
}
function quantity(value){
 if(typeof value!=='string'||value.length>1000||!/^\d+(?:[.,]\d+)?$/.test(value))return null;
 const [whole,fraction='']=value.replace(',','.').split('.');
 const n=BigInt(whole+fraction);return n>0n?{n,scale:fraction.length}:null;
}
function scaled(q,scale){return q.n*10n**BigInt(scale-q.scale);}
function formatQuantity(n,scale){
 const s=n.toString().padStart(scale+1,'0');
 if(!scale)return s;
 const fraction=s.slice(-scale).replace(/0+$/,'');
 return s.slice(0,-scale)+(fraction?','+fraction:'');
}
function validate(input){
 const errors=[],tables={};
 for(const [kind,columns] of Object.entries(schema)){
  let rows;try{rows=parseCsv(input[kind]);}catch(e){errors.push(kind+': '+e.message);continue;}
  if(!rows.length){errors.push(kind+': Kopfzeile fehlt.');continue;}
  const head=rows.shift().map(x=>x.trim());
  if(new Set(head).size!==head.length||columns.some(c=>!head.includes(c))){errors.push(kind+': erforderliche oder eindeutige Spalten fehlen.');continue;}
  tables[kind]=[];const ids=new Set();
  rows.forEach((r,i)=>{const label=kind+' Zeile '+(i+2);if(r.length!==head.length){errors.push(label+': falsche Spaltenzahl.');return;}
   const obj=Object.fromEntries(head.map((k,j)=>[k,r[j].trim()]));
   if(columns.some(c=>!obj[c]))errors.push(label+': Pflichtfeld leer.');
   const id=kind==='ships'?JSON.stringify([obj.lieferung,obj.auftrag,obj.fertigungslos]):obj[columns[0]];if(ids.has(id))errors.push(label+': doppelte Kennung '+id);ids.add(id);
   const q=obj[kind==='orders'?'sollmenge':'menge'];if(!quantity(q))errors.push(label+': Menge muss eine positive Dezimalzahl mit höchstens 1000 Zeichen sein.');
   tables[kind].push(obj);
  });
 }
 if(Object.keys(tables).length!==3)return {errors,tables};
 for(const [kind,rows] of Object.entries(tables))if(!rows.length)errors.push(kind+': keine Datensätze vorhanden.');
 const orders=new Map(tables.orders.map(x=>[x.auftrag,x]));const lots=new Map();
 for(const x of tables.uses){if(!orders.has(x.auftrag))errors.push('Verwendung '+x.ereignis+': Auftrag fehlt.');
  if(lots.has(x.fertigungslos)&&lots.get(x.fertigungslos)!==x.auftrag)errors.push('Fertigungslos '+x.fertigungslos+': mehreren Aufträgen zugeordnet.');
  lots.set(x.fertigungslos,x.auftrag);
 }
 for(const x of tables.ships){if(!orders.has(x.auftrag))errors.push('Lieferung '+x.lieferung+': Auftrag fehlt.');
  if(!lots.has(x.fertigungslos)||lots.get(x.fertigungslos)!==x.auftrag)errors.push('Lieferung '+x.lieferung+': Fertigungslos nicht passend belegt.');
 }
 const balances=[];
 if(!errors.length){
  const grouped=new Map();
  for(const x of tables.ships){
   const order=orders.get(x.auftrag);
   if(x.einheit!==order.einheit){errors.push('Lieferung '+x.lieferung+': Einheit weicht vom Auftrag ab.');continue;}
   if(!grouped.has(x.auftrag))grouped.set(x.auftrag,[]);
   grouped.get(x.auftrag).push(quantity(x.menge));
  }
  for(const order of tables.orders){
   const target=quantity(order.sollmenge), parts=grouped.get(order.auftrag)||[];
   const scale=parts.reduce((s,q)=>Math.max(s,q.scale),target.scale);
   const goal=scaled(target,scale), delivered=parts.reduce((s,q)=>s+scaled(q,scale),0n);
   if(delivered>goal){errors.push('Auftrag '+order.auftrag+': Liefermenge übersteigt die Sollmenge.');continue;}
   balances.push({auftrag:order.auftrag,einheit:order.einheit,soll:formatQuantity(goal,scale),geliefert:formatQuantity(delivered,scale),offen:formatQuantity(goal-delivered,scale),complete:delivered===goal});
  }
 }
 return {errors,tables,balances};
}

module.exports = {validate};
