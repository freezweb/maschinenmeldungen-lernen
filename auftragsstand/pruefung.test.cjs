const test=require('node:test'); const assert=require('node:assert/strict');
const {pruefeAuftragsstand:run}=require('./pruefung.cjs');
const base=()=>({beispiel:'HYPOTHETISCH',auftrag:'DEMO-A10',staende:[
 {revision:1,soll:10,freigegeben:true,empfangen:true,umgesetzt:true},
 {revision:2,soll:12,freigegeben:true,empfangen:true,umgesetzt:false}],
 meldungen:[{id:'DEMO-M01',revision:1,gut:4,ausschuss:1}]});
test('Empfang von Stand2 ist keine Umsetzung; Mengen bleiben bei Stand1',()=>{
 const r=run(base()); assert.equal(r.aktueller_freigegebener_stand.revision,2);
 assert.equal(r.aktueller_freigegebener_stand.umgesetzt,false);
 assert.deepEqual(r.bekannte_rueckmeldungen_je_stand,[{revision:1,gut:4,ausschuss:1,meldungen:1}]);
 assert.equal(r.standwechsel_zu_klaeren,true); assert.equal(r.reale_restmengen_und_fertigstatus,'nicht_bestimmt');
});
test('Identische Wiederholung addiert keine zweite Menge',()=>{
 const x=base(); x.meldungen.push({...x.meldungen[0]}); const r=run(x);
 assert.equal(r.identische_wiederholungen,1); assert.equal(r.bekannte_rueckmeldungen_je_stand[0].gut,4);
});
test('Widerspruch sperrt die ganze Meldungsgruppe, auch die erste Variante',()=>{
 const x=base(); x.meldungen.push({...x.meldungen[0],gut:5}); const r=run(x);
 assert.deepEqual(r.bekannte_rueckmeldungen_je_stand,[]);
 assert.deepEqual(r.klaerfaelle,[{id:'DEMO-M01',grund:'widerspruechliche_meldung'}]);
 assert.equal(r.reale_restmengen_und_fertigstatus,'nicht_bestimmt');
});
test('Andere Standnummer unter derselben Meldungs-ID ist Widerspruch',()=>{
 const x=base(); x.meldungen.push({...x.meldungen[0],revision:2});
 assert.equal(run(x).klaerfaelle[0].grund,'widerspruechliche_meldung');
});
test('Unbekannter Stand wird nicht auf den aktuellen umgebucht',()=>{
 const x=base(); x.meldungen[0].revision=9; const r=run(x);
 assert.deepEqual(r.bekannte_rueckmeldungen_je_stand,[]); assert.equal(r.klaerfaelle[0].grund,'auftragsstand_unbekannt');
});
test('Empfangener Entwurf wird nicht zum freigegebenen Stand',()=>{
 const x=base(); x.staende.push({revision:3,soll:20,freigegeben:false,empfangen:true,umgesetzt:false});
 x.meldungen[0].revision=3; const r=run(x);
 assert.equal(r.aktueller_freigegebener_stand.revision,2); assert.equal(r.klaerfaelle[0].grund,'stand_nicht_freigegeben_oder_umgesetzt');
});
test('Rückmeldung zum nur empfangenen, nicht umgesetzten Stand bleibt Klärfall',()=>{
 const x=base(); x.meldungen[0].revision=2; assert.equal(run(x).klaerfaelle.length,1);
});
test('Mengen verschiedener Stände werden getrennt statt zu einem Rest addiert',()=>{
 const x=base(); x.staende[1].umgesetzt=true; x.meldungen.push({id:'DEMO-M02',revision:2,gut:2,ausschuss:0});
 assert.deepEqual(run(x).bekannte_rueckmeldungen_je_stand,[{revision:1,gut:4,ausschuss:1,meldungen:1},{revision:2,gut:2,ausschuss:0,meldungen:1}]);
});
test('Ohne Freigabe gibt es keinen aktuellen freigegebenen Stand',()=>{
 const x=base(); x.staende=x.staende.map(r=>({...r,freigegeben:false,umgesetzt:false}));
 assert.equal(run(x).aktueller_freigegebener_stand,null);
});
test('Reihenfolge der Meldungen entscheidet keine widersprüchliche Menge',()=>{
 const x=base(); x.meldungen.push({...x.meldungen[0],gut:8},{id:'DEMO-M02',revision:1,gut:1,ausschuss:0});
 const expected=run(x); x.meldungen.reverse(); assert.deepEqual(run(x),expected);
});
test('Ungültige Stände und Mengen liefern kein Teilergebnis',()=>{
 for(const change of [x=>x.staende.push({...x.staende[0]}),x=>{x.staende[1].umgesetzt=true;x.staende[1].empfangen=false;},x=>x.meldungen[0].gut='4',x=>x.meldungen[0].ausschuss=-1,x=>x.beispiel='ECHT']) {
  const x=base(); change(x); assert.throws(()=>run(x));
 }
});
