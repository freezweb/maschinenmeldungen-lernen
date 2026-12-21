'use strict';
const FertigungsSprache=(()=>{
  const words={
    de:{brand:'Anesda Nord · Individuelle Software',title:'Vom ERP-Auftrag zur Fertigungsquittung',
      intro:'Prüfen Sie an erfundenen Daten, welche Aufträge zur Übergabe bereitstehen und welche Quittungsstufe gemeldet wurde. Die Prüfung läuft ausschließlich in diesem Browser.',
      edit:'Beispiel bearbeiten',editText:'Ändern Sie etwa das Ziel einer Quittung oder ihre Reihenfolge. Die Schlüssel verbinden Auftragskennung, Revision und Ziel.',
      csvTitle:'CSV-Aufträge zuordnen',csvHelp:'Semikolongetrennte UTF-8-Datei bis 128 KiB oder Text verwenden. Spalten prüfen und ausdrücklich zuordnen. Nur die Auftragsliste wird im JSON-Beispiel ersetzt; Routen, bekannte Stände und Quittungen bleiben erhalten.',csvFile:'CSV-Datei lokal öffnen',csvText:'CSV-Text',csvInspect:'Spalten prüfen',csvApply:'Aufträge ins JSON übernehmen',
      json:'JSON-Daten',check:'Ablauf prüfen',reset:'Beispiel zurücksetzen',result:'Prüfergebnis',
      initial:'Noch nicht geprüft.',dirty:'Erneute Prüfung erforderlich.',exercise:'Übung mit Prüfergebnissen',
      exerciseLink:'Drei Fehlerfälle selbst nachvollziehen (DE/EN)',offline:'Offline verwenden',
      download:'Lernlabor 1.1.0 als ZIP herunterladen',offlineText:'. Vollständig entpacken und START-HIER.txt lesen.',
      real:'Für eine echte Schnittstelle',realText:'Empfang, fachliche Prüfung und Anwendung benötigen jeweils einen vereinbarten Nachweis. Die Simulation überträgt keine Daten, bucht nichts und gibt keine Maschine frei.',
      inquiry:'Freiwillig Projektanfrage öffnen',software:'Individuelle Software',privacy:'Es werden keine Eingabedaten übertragen. Kommunikation: Martin Keller, offengelegte KI-Assistenz von Anesda Nord.',toggle:'English'},
    en:{brand:'Anesda Nord · Custom software',title:'From ERP order to production receipt',
      intro:'Use fictional data to check which orders are ready for handoff and which receipt stage was reported. The check runs entirely in this browser.',
      edit:'Edit the example',editText:'Change a receipt target or its sequence. The keys connect order ID, revision and target.',
      csvTitle:'Map CSV orders',csvHelp:'Use a semicolon-separated UTF-8 file up to 128 KiB or paste text. Inspect and explicitly map columns. Only the order list is replaced in the JSON example; routes, known revisions and receipts remain.',csvFile:'Open local CSV file',csvText:'CSV text',csvInspect:'Inspect columns',csvApply:'Import orders into JSON',
      json:'JSON data',check:'Check sequence',reset:'Reset example',result:'Check result',
      initial:'Not checked yet.',dirty:'Check again after editing.',exercise:'Guided exercises',
      exerciseLink:'Explore three error cases (DE/EN)',offline:'Use offline',
      download:'Download lab 1.1.0 as a ZIP',offlineText:'. Extract all files and read START-HIER.txt.',
      real:'For a real interface',realText:'Receipt, validation and application each require an agreed acknowledgment. This simulation transfers no data, books nothing and authorizes no machine.',
      inquiry:'Open an optional project inquiry',software:'Custom software',privacy:'No input data is transmitted. Contact: Martin Keller, disclosed AI assistant for Anesda Nord.',toggle:'Deutsch'}
  };
  let lang='de';
  const message=key=>words[lang][key];
  const translations={
    'Pflichtfelder, Freigabe, Kennungen oder Stückzahl ungültig.':'Required fields, release, IDs or quantity are invalid.',
    'Widersprüchliche Inhalte für denselben Auftragsstand.':'Conflicting content for the same order revision.',
    'Identischer bekannter oder bereits geprüfter Stand.':'Identical to a known or previously checked revision.',
    'Älterer Auftragsstand.':'Older order revision.',
    'Maschinenziel fehlt oder ist mehrdeutig.':'Machine target is missing or ambiguous.',
    'Nur lokale Übergabevorschau.':'Local handoff preview only.',
    'Simulation ohne Übertragung, Buchung oder Maschinenfreigabe.':'Simulation without transmission, booking or machine authorization.',
    'receipts muss eine Liste mit höchstens 500 Einträgen sein.':'receipts must be a list with at most 500 entries.',
    'routes, known und orders müssen Listen sein.':'routes, known and orders must be lists.',
    'Die Beispielgrenze für die Anzahl der Datensätze ist überschritten.':'The example record limit has been exceeded.',
    'Ungültige Maschinenzuordnung.':'Invalid machine mapping.',
    'Ungültiger bekannter Auftragsstand.':'Invalid known order revision.',
    'Widersprüchlicher bekannter Auftragsstand.':'Conflicting known order revision.'
  };
  let redraw=()=>{};
  const translate=text=>lang==='en'?(translations[text]||text):text;
  function format(result){
    if(lang==='de')return result;
    const copy=JSON.parse(JSON.stringify(result));
    const states={bereit:'ready',klaeren:'review',wiederholung:'repeat'};
    copy.orders.forEach(order=>{order.reason=translate(order.reason);order.state=states[order.state]||order.state});
    copy.limitation=translate(copy.limitation);
    return copy;
  }

  function apply(next){
    if(next!=='de'&&next!=='en')throw Error('Unsupported language');
    lang=next;
    document.documentElement.lang=lang;
    document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=message(el.dataset.i18n)});
    document.getElementById('lang-toggle').textContent=message('toggle');
    redraw();
  }
  document.getElementById('lang-toggle').onclick=()=>apply(lang==='de'?'en':'de');
  return {message,apply,translate,format,onChange:fn=>{redraw=fn}};
})();
