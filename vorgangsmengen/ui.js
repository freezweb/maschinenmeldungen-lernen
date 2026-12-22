const ids = ['order','previousGood','previousScrap','currentGood','currentScrap','requested'];
const defaults = [100,82,8,35,2,50];
function readValues() {
  return Object.fromEntries(ids.map(id => [id, document.getElementById(id).valueAsNumber]));
}
function showResult() {
  const values = readValues();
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
document.getElementById('export').addEventListener('click', () => {
  try {
    const csv = quantityCsv(readValues());
    const url = URL.createObjectURL(new Blob([csv], {type:'text/csv;charset=utf-8'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'vorgangsmengen.csv';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showResult();
  } catch (e) { document.getElementById('result').textContent = e.message; }
});
showResult();
