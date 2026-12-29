(function () {
  'use strict';
  const input = document.getElementById('stufen-input');
  const result = document.getElementById('stufen-result');
  const sample = {auftrag:'A-1',einheit:'Stück',start:10,schritte:[
    {id:'A',eingang:10,gut:10,ausschuss:0,offen:0},
    {id:'B',eingang:10,gut:8,ausschuss:2,offen:0}
  ]};
  function run() {
    try { result.textContent = JSON.stringify(Arbeitsgaenge.pruefe(JSON.parse(input.value)), null, 2); }
    catch (e) { result.textContent = 'Prüfung gestoppt: ' + e.message; }
  }
  function reset() { input.value = JSON.stringify(sample, null, 2); run(); }
  document.getElementById('stufen-run').onclick = run;
  document.getElementById('stufen-reset').onclick = reset;
  reset();
})();
