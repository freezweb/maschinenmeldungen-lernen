const ids = ['order','previousGood','previousScrap','currentGood','currentScrap','requested'];
const defaults = [100,82,8,35,2,50];
function showResult() {
  const values = Object.fromEntries(ids.map(id => [id, document.getElementById(id).valueAsNumber]));
  const result = document.getElementById('result');
  try {
    const r = calculate(values);
    result.textContent = `Im Vorgang davor noch offen: ${r.previousOpen} Stück.\nIm Folgegang bereits bearbeitet: ${r.currentProcessed} Stück.\nVerfügbar: ${r.available} Stück.\n` +
      (r.requestedAllowed ? 'Die gewünschte zusätzliche Menge liegt innerhalb der verfügbaren Menge.' : `Die gewünschte Menge ist um ${r.excess} Stück zu hoch.`);
  } catch (e) { result.textContent = e.message; }
}
document.getElementById('check').addEventListener('click', showResult);
document.getElementById('reset').addEventListener('click', () => {
  ids.forEach((id, i) => { document.getElementById(id).value = defaults[i]; });
  showResult();
});
showResult();
