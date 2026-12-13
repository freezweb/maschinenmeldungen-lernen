'use strict';
// © 2026 Anesda Nord UG (haftungsbeschränkt). Siehe ../NOTICE.md.
function mountOrderView(document, calculate) {
 const choose=document.getElementById('situation'), answer=document.getElementById('ergebnis');
 const status=document.getElementById('status'), list=document.getElementById('meldungen');
 const base=()=>({beispiel:'HYPOTHETISCH',auftrag:'DEMO-A10',staende:[
  {revision:1,soll:10,freigegeben:true,empfangen:true,umgesetzt:true},
  {revision:2,soll:12,freigegeben:true,empfangen:true,umgesetzt:false}],
  meldungen:[{id:'DEMO-M01',revision:1,gut:4,ausschuss:1}]});
 const reasons={widerspruechliche_meldung:'Widersprüchliche Angaben unter derselben Meldungskennung. Ganze Gruppe zurückgestellt.',auftragsstand_unbekannt:'Der genannte Auftragsstand ist unbekannt. Keine Zuordnung zum neuesten Stand erfunden.',stand_nicht_freigegeben_oder_umgesetzt:'Der genannte Stand ist nicht freigegeben oder noch nicht umgesetzt. Rückmeldung zur Klärung zurückgestellt.'};
 function fixture(key) {
  const x=base();
  if(key==='wiederholung') x.meldungen.push({...x.meldungen[0]});
  else if(key==='widerspruch') x.meldungen.push({...x.meldungen[0],gut:5});
  else if(key==='unbekannt') x.meldungen[0].revision=9;
  else if(key==='entwurf') {x.staende.push({revision:3,soll:20,freigegeben:false,empfangen:true,umgesetzt:false});x.meldungen[0].revision=3;}
  else if(key!=='wechsel') throw Error('Auswahl ungueltig');
  return x;
 }
 function clear() {
  answer.hidden=true;list.replaceChildren();document.getElementById('fehler').hidden=true;
  status.textContent='Auswahl geändert. Bitte Situation prüfen.';
 }
 function add(text) {const li=document.createElement('li');li.textContent=text;list.append(li);}
 function show() {
  clear();
  try {
   const data=fixture(choose.value), r=calculate(data), current=r.aktueller_freigegebener_stand;
   document.getElementById('freigabe').textContent=current?'Stand '+current.revision+' · Soll '+current.soll+' Stück · freigegeben':'Kein freigegebener Stand bekannt';
   document.getElementById('umsetzung').textContent=current?(current.empfangen?'Empfangen':'Nicht empfangen')+' · '+(current.umgesetzt?'Umsetzung im Beispiel bestätigt':'Umsetzung noch nicht bestätigt'):'Keine Aussage zur Umsetzung';
   document.getElementById('eingang').textContent=data.meldungen.map(m=>m.id+' / Stand '+m.revision+': '+m.gut+' gut, '+m.ausschuss+' Ausschuss').join(' · ');
   for(const row of r.bekannte_rueckmeldungen_je_stand) add('Stand '+row.revision+': '+row.gut+' gut, '+row.ausschuss+' Ausschuss aus '+row.meldungen+' eindeutiger Meldung. Nicht auf einen anderen Stand umgebucht.');
   for(const row of r.klaerfaelle) add(row.id+': '+reasons[row.grund]);
   if(r.identische_wiederholungen) add(r.identische_wiederholungen+' identische Wiederholung nicht erneut addiert.');
   document.getElementById('wechsel').textContent=r.standwechsel_zu_klaeren?'Standwechsel klären: Empfang ist keine Umsetzung. Rückmeldungen bleiben ihrem angegebenen Stand zugeordnet.':'Keine zusätzliche Standwechselklärung aus diesen Beispielmerkmalen. Das ist keine reale Freigabe.';
   status.textContent='Erfundenes Beispiel geprüft. Keine reale Restmenge oder Fertigmeldung bestimmt.';
   answer.hidden=false;
  } catch {
   document.getElementById('fehler').hidden=false;status.textContent='Kein Ergebnis erstellt.';
  }
 }
 choose.addEventListener('change',clear);
 document.getElementById('pruefen').addEventListener('click',show);
 document.getElementById('zuruecksetzen').addEventListener('click',()=>{choose.value='wechsel';clear();status.textContent='Beispiel zurückgesetzt. Bitte Situation prüfen.';});
 choose.value='wechsel';clear();status.textContent='Beispiel bereit. Bitte Situation prüfen.';
 document.getElementById('pruefen').disabled=false;document.getElementById('zuruecksetzen').disabled=false;
}
