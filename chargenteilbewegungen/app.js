'use strict';
(() => {
  const form = document.getElementById('movement-form');
  const result = document.getElementById('result');
  const download = document.getElementById('download-report');
  let report = null;
  const stock = {material:'M1',lot:'L1',location:'A',grade:'released'};
  const hold = {...stock,grade:'hold'};
  function show() {
    try {
      const n = id => Number(document.getElementById(id).value);
      const events = [
        {id:'R1',type:'receive',stock,grams:n('received')},
        {id:'C1',type:'consume',stock,grams:n('consumed'),order:'O1'},
        {id:'T1',type:'return',consumption:'C1',grams:n('returned')},
        {id:'Q1',type:'reclassify',from:stock,to:hold,grams:n('reclassified')}
      ];
      const r = globalThis.ChargenLedger.replay(events);
      report = globalThis.ChargenLedger.reportCsv(events);
      download.disabled = false;
      result.replaceChildren();
      const p = document.createElement('p');
      p.textContent = 'Freigegeben: ' + (r.stock.find(x=>x.key[3]==='released')?.grams || 0) +
        ' g · Gesperrt: ' + (r.stock.find(x=>x.key[3]==='hold')?.grams || 0) +
        ' g · Nettoverbrauch: ' + r.consumption[0].netGrams + ' g';
      const detail = document.createElement('details');
      const summary = document.createElement('summary'); summary.textContent = 'Belegfolge anzeigen';
      const pre = document.createElement('pre'); pre.textContent = JSON.stringify(r.journal,null,2);
      detail.append(summary,pre); result.append(p,detail);
    } catch (e) {
      report = null; download.disabled = true;
      result.replaceChildren();
      const p = document.createElement('p'); p.className = 'error';
      p.textContent = 'Mengen nicht möglich. Bitte positive ganze Grammwerte prüfen. Verbrauch und Umklassifizierung dürfen den verfügbaren Bestand nicht überschreiten; Rückgabe höchstens Verbrauch.';
      result.append(p);
    }
  }
  download.addEventListener('click', () => {
    if (!report) return;
    const url = URL.createObjectURL(new Blob([report], {type:'text/csv;charset=utf-8'}));
    const a = document.createElement('a'); a.href = url; a.download = 'chargen-pruefbericht.csv';
    a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  form.addEventListener('input', () => { report = null; download.disabled = true; });
  form.addEventListener('submit',e=>{e.preventDefault();show();});
  form.addEventListener('reset',()=>setTimeout(show,0));
  show();
})();
