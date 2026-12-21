'use strict';
const FertigungsSprache=(()=>{
  const words={
    de:{brand:'Anesda Nord · Individuelle Software',title:'Vom ERP-Auftrag zur Fertigungsquittung',
      intro:'Prüfen Sie an erfundenen Daten, welche Aufträge zur Übergabe bereitstehen und welche Quittungsstufe gemeldet wurde. Die Prüfung läuft ausschließlich in diesem Browser.',
      edit:'Beispiel bearbeiten',editText:'Ändern Sie etwa das Ziel einer Quittung oder ihre Reihenfolge. Die Schlüssel verbinden Auftragskennung, Revision und Ziel.',
      json:'JSON-Daten',check:'Ablauf prüfen',reset:'Beispiel zurücksetzen',result:'Prüfergebnis',
      initial:'Noch nicht geprüft.',dirty:'Erneute Prüfung erforderlich.',exercise:'Übung mit Prüfergebnissen',
      exerciseLink:'Drei Fehlerfälle selbst nachvollziehen (DE/EN)',offline:'Offline verwenden',
      download:'Lernlabor als ZIP herunterladen',offlineText:'. Vollständig entpacken und START-HIER.txt lesen.',
      real:'Für eine echte Schnittstelle',realText:'Empfang, fachliche Prüfung und Anwendung benötigen jeweils einen vereinbarten Nachweis. Die Simulation überträgt keine Daten, bucht nichts und gibt keine Maschine frei.',
      inquiry:'Freiwillig Projektanfrage öffnen',software:'Individuelle Software',privacy:'Es werden keine Eingabedaten übertragen. Kommunikation: Martin Keller, offengelegte KI-Assistenz von Anesda Nord.',toggle:'English'},
    en:{brand:'Anesda Nord · Custom software',title:'From ERP order to production receipt',
      intro:'Use fictional data to check which orders are ready for handoff and which receipt stage was reported. The check runs entirely in this browser.',
      edit:'Edit the example',editText:'Change a receipt target or its sequence. The keys connect order ID, revision and target.',
      json:'JSON data',check:'Check sequence',reset:'Reset example',result:'Check result',
      initial:'Not checked yet.',dirty:'Check again after editing.',exercise:'Guided exercises',
      exerciseLink:'Explore three error cases (DE/EN)',offline:'Use offline',
      download:'Download the lab as a ZIP',offlineText:'. Extract all files and read START-HIER.txt.',
      real:'For a real interface',realText:'Receipt, validation and application each require an agreed acknowledgment. This simulation transfers no data, books nothing and authorizes no machine.',
      inquiry:'Open an optional project inquiry',software:'Custom software',privacy:'No input data is transmitted. Contact: Martin Keller, disclosed AI assistant for Anesda Nord.',toggle:'Deutsch'}
  };
  let lang='de';
  const message=key=>words[lang][key];
  function apply(next){
    if(next!=='de'&&next!=='en')throw Error('Unsupported language');
    lang=next;
    document.documentElement.lang=lang;
    document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=message(el.dataset.i18n)});
    document.getElementById('lang-toggle').textContent=message('toggle');
  }
  document.getElementById('lang-toggle').onclick=()=>apply(lang==='de'?'en':'de');
  return {message,apply};
})();
