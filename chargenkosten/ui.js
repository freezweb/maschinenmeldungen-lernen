'use strict';
const rows = document.querySelector('#rows'), result = document.querySelector('#result');
const error = document.querySelector('#error');
function invalidate() { result.hidden = true; error.textContent = ''; }
function addRow(id = '', quantity = '', price = '') {
  if (rows.children.length >= 50) return;
  const row = document.createElement('div'); row.className = 'row';
  for (const [label, value, field] of [['Chargenkennung', id, 'id'], ['Menge', quantity, 'quantity'], ['Preis je Einheit in €', price, 'price']]) {
    const l = document.createElement('label'), input = document.createElement('input');
    l.append(document.createTextNode(label)); input.value = value; input.dataset.field = field;
    input.maxLength = field === 'id' ? 40 : 10; if (field !== 'id') input.inputMode = 'decimal';
    l.append(input); row.append(l);
  }
  const remove = document.createElement('button'); remove.type = 'button'; remove.textContent = 'Entfernen';
  remove.addEventListener('click', () => { row.remove(); invalidate(); }); row.append(remove); rows.append(row); invalidate();
}
function reset() {
  rows.replaceChildren(); document.querySelector('#unit').value = 'kg';
  addRow('DEMO-A', '3,5', '0,00'); addRow('DEMO-B', '1,5', '12,00'); invalidate();
}
document.querySelector('#add').addEventListener('click', () => addRow());
document.querySelector('#reset').addEventListener('click', reset);
document.querySelector('#unit').addEventListener('change', invalidate);
rows.addEventListener('input', invalidate);
document.querySelector('#run').addEventListener('click', () => {
  invalidate();
  try {
    const input = [...rows.children].map(row => Object.fromEntries([...row.querySelectorAll('input')].map(i => [i.dataset.field, i.value])));
    const r = ChargenKosten.calculate(input, document.querySelector('#unit').value);
    document.querySelector('#summary').textContent = `Gesamtmenge ${r.quantity} ${r.unit} · Summe ${r.totalRounded} € (ungerundet ${r.totalExact} €) · gewogener Preis ${r.average} € je ${r.unit}.`;
    const body = document.querySelector('#lines'); body.replaceChildren();
    for (const line of r.lines) { const tr = document.createElement('tr');
      for (const v of [line.id, line.quantity, line.price, line.exactValue]) { const td = document.createElement('td'); td.textContent = v; tr.append(td); }
      body.append(tr);
    }
    result.hidden = false;
  } catch (e) { error.textContent = e.message; }
});
reset();
