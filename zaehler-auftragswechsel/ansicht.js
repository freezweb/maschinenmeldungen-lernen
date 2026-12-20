(function () {
  'use strict';
  const mode=document.getElementById('mode');
  const input=document.getElementById('input-data');
  const status=document.getElementById('input-status');
  function rows(target, values) {
    const body=document.getElementById(target);
    body.replaceChildren();
    for (const cells of values) {
      const tr=document.createElement('tr');
      for (const value of cells) { const td=document.createElement('td'); td.textContent=String(value); tr.append(td); }
      body.append(tr);
    }
  }
  function render(data) {
    const result=ZaehlerAuftrag.check(data);
    rows('readings',data.readings.map(r=>[r.at,r.count]));
    rows('results',result.map(r=>[r.auftrag,r.grund || r.status,r.stueck ?? 'Offen']));
  }
  mode.addEventListener('change',()=>{render(ZaehlerAuftrag.example(mode.value));status.textContent='Beispiel angezeigt.';});
  document.getElementById('sample').addEventListener('click',()=>{
    input.value=JSON.stringify(ZaehlerAuftrag.example('normal'),null,2);
    status.textContent='Beispiel eingesetzt. Mit „Daten prüfen“ auswerten.';
  });
  document.getElementById('check-input').addEventListener('click',()=>{
    try {
      const data=ZaehlerAuftrag.parseInput(input.value);
      render(data);status.textContent='Lokale Prüfung abgeschlossen. Ergebnisse stehen oben.';
    } catch (error) {
      rows('readings',[]);rows('results',[]);
      status.textContent=error.message;
    }
  });
  render(ZaehlerAuftrag.example(mode.value));
})();
