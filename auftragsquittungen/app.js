'use strict';
const form = document.getElementById('check-form');
const input = document.getElementById('input');
const status = document.getElementById('status');
const rows = document.getElementById('rows');
const results = document.getElementById('results');
const example = {
  orders: [{order:'DEMO-A',revision:1},{order:'DEMO-A',revision:2}],
  receipts: [
    {id:'DEMO-R1',order:'DEMO-A',revision:1,stage:'received'},
    {id:'DEMO-R2',order:'DEMO-A',revision:2,stage:'received'},
    {id:'DEMO-R2',order:'DEMO-A',revision:2,stage:'received'},
    {id:'DEMO-R3',order:'DEMO-A',revision:2,stage:'applied'},
    {id:'DEMO-R4',order:'DEMO-A',revision:2,stage:'validated'},
    {id:'DEMO-R5',order:'DEMO-A',revision:2,stage:'applied'}
  ]
};
const labels = {received:'Empfangen',validated:'Geprüft',applied:'Anwendung gemeldet',
  invalid:'Ungültig',duplicate:'Wiederholung',conflict:'Widersprüchliche ID',
  unknown_order_revision:'Unbekannter Auftragsstand',stale_revision:'Veraltete Revision',
  out_of_sequence:'Stufe übersprungen oder wiederholt'};
function clear() { rows.replaceChildren(); results.hidden = true; status.textContent = ''; }
function resetExample() { input.value = JSON.stringify(example,null,2); clear(); }
input.addEventListener('input',clear);
form.addEventListener('reset',e=>{e.preventDefault();resetExample();});
form.addEventListener('submit',e=>{
  e.preventDefault(); clear();
  try {
    if (input.value.length > 100000) throw new Error('Eingabe zu groß.');
    const data = JSON.parse(input.value);
    const report = OrderReceipts.check(data.orders,data.receipts);
    for (const item of report) {
      const row = document.createElement('tr');
      for (const value of [item.id || '–',labels[item.result] || 'Unbekannt']) {
        const cell = document.createElement('td'); cell.textContent = value; row.append(cell);
      }
      rows.append(row);
    }
    results.hidden = false; status.textContent = report.length + ' Quittungen geprüft.';
  } catch (error) { status.textContent = 'Eingabe konnte nicht geprüft werden. Prüfen Sie JSON und Auftragsstände.'; }
});
resetExample();
