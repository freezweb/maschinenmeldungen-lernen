(function () {
  'use strict';
  const mode=document.getElementById('mode');
  function rows(target, values) {
    const body=document.getElementById(target);
    body.replaceChildren();
    for (const cells of values) {
      const tr=document.createElement('tr');
      for (const value of cells) { const td=document.createElement('td'); td.textContent=String(value); tr.append(td); }
      body.append(tr);
    }
  }
  function render() {
    const input=ZaehlerAuftrag.example(mode.value);
    rows('readings',input.readings.map(r=>[r.at,r.count]));
    rows('results',ZaehlerAuftrag.check(input).map(r=>[r.auftrag,r.grund || r.status,r.stueck ?? 'Offen']));
  }
  mode.addEventListener('change',render); render();
})();
