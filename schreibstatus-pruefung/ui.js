(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const words = {
    de: {
      title:'Teilweise Schreibbestätigung prüfen',
      intro:'Fiktive Datenpunkte. Diese lokale Lernhilfe verbindet sich mit keiner Maschine und führt keine Schreibvorgänge aus.',
      inputTitle:'Versuch',presetLabel:'Beispiel wählen',pointsLabel:'Angefragte Datenpunkte (JSON)',
      replyLabel:'Gemeldete Einzelantworten (JSON)',check:'Lokal prüfen',resultTitle:'Prüfergebnis',
      pointHead:'Datenpunkt',reasonHead:'Einordnung',
      boundary:'Auch eine positive Antwort belegt keinen physischen Anlagenzustand. Vor einer Wiederholung den tatsächlichen Zustand und die freigegebenen Verfahren prüfen.',
      article:'Fachbeitrag', presets:['Beide bestätigt','Ein Punkt abgelehnt','Antwort fehlt','Doppelte Antwort','Unerwarteter Punkt'],
      accepted:'Positiv gemeldet',rejected:'Abgelehnt',unknown:'Ungeklärt',missing:'Antwort fehlt',
      duplicate:'Mehrfach gemeldet',reported_complete:'Alle angefragten Punkte positiv gemeldet',
      review_required:'Abgleich erforderlich',invalid:'Ungültige Eingabe. JSON, Kennungen und Status prüfen.',
      changed:'Eingabe geändert. Bitte erneut lokal prüfen.', unexpected:'Unerwartete Punkte'
    },
    en: {
      title:'Review partial write responses',
      intro:'Fictional data points. This local learning tool connects to no machine and performs no writes.',
      inputTitle:'Experiment',presetLabel:'Choose example',pointsLabel:'Requested data points (JSON)',
      replyLabel:'Reported individual responses (JSON)',check:'Review locally',resultTitle:'Review result',
      pointHead:'Data point',reasonHead:'Assessment',
      boundary:'A positive response does not establish physical machine state. Check actual state and approved procedures before any retry.',
      article:'Technical article', presets:['Both accepted','One rejected','Missing response','Duplicate response','Unexpected point'],
      accepted:'Reported accepted',rejected:'Rejected',unknown:'Unresolved',missing:'Response missing',
      duplicate:'Reported multiple times',reported_complete:'All requested points reported accepted',
      review_required:'Reconciliation required',invalid:'Invalid input. Check JSON, identifiers and statuses.',
      changed:'Input changed. Review locally again.',unexpected:'Unexpected points'
    }
  };
  const points = ['MENGE_SOLL','AUFTRAG_REF'];
  const ok = points.map(point => ({point,status:'accepted'}));
  const examples = [ok, [ok[0],{point:points[1],status:'rejected'}], [ok[0]],
    [...ok,ok[0]], [...ok,{point:'FREMD',status:'accepted'}]];
  let language = 'de', last = null, changed = false;
  function draw() {
    const w = words[language];
    document.documentElement.lang = language;
    for (const id of ['title','intro','inputTitle','presetLabel','pointsLabel','replyLabel','check',
                       'resultTitle','pointHead','reasonHead','boundary','article']) $(id).textContent = w[id];
    const index = $('preset').selectedIndex < 0 ? 0 : $('preset').selectedIndex;
    $('preset').replaceChildren(...w.presets.map((label,i) => {
      const option = document.createElement('option'); option.value = String(i); option.textContent = label; return option;
    }));
    $('preset').selectedIndex = index;
    $('rows').replaceChildren(); $('extra').textContent = '';
    $('status').textContent = last === false ? w.invalid : changed ? w.changed : last ? w[last.state] : '';
    if (!last || changed) return;
    for (const row of last.rows) {
      const tr = document.createElement('tr');
      for (const value of [row.point,w[row.reason]]) {
        const td = document.createElement('td'); td.textContent = value; tr.append(td);
      }
      $('rows').append(tr);
    }
    if (last.unexpected.length) $('extra').textContent = w.unexpected + ': ' + last.unexpected.join(', ');
  }
  function check() {
    changed = false;
    try { last = WriteReview.review(JSON.parse($('points').value), JSON.parse($('replies').value)); }
    catch (_) { last = false; }
    draw();
  }
  function preset() {
    $('points').value = JSON.stringify(points,null,2);
    $('replies').value = JSON.stringify(examples[Number($('preset').value)],null,2);
    check();
  }
  $('lang').addEventListener('change', () => { language = $('lang').value; draw(); });
  $('preset').addEventListener('change', preset);
  $('check').addEventListener('click', check);
  for (const id of ['points','replies']) $(id).addEventListener('input', () => {
    last = null; changed = true; draw();
  });
  draw(); preset();
})();
