'use strict';
const form = document.getElementById('settings');
const labels = {append: 'Unfiltered', window: 'Time window', keyed: 'Stable identifier'};
function render() {
  if (!form.checkValidity()) return;
  const value = id => Number(document.getElementById(id).value);
  const data = ProductionReplay.compare(value('orders'), value('delay'), document.getElementById('conflict').checked, value('window'));
  document.getElementById('summary').textContent = `${data.orders} orders · ${data.events} valid movements · ${data.deliveries} deliveries · reference quantity ${data.expectedQuantity}`;
  const body = document.getElementById('results');
  body.replaceChildren();
  for (const [mode, r] of Object.entries(data.results)) {
    const row = document.createElement('tr');
    for (const value of [labels[mode], r.booked, r.conflicts, r.wrong, r.error]) {
      const cell = document.createElement('td'); cell.textContent = String(value); row.appendChild(cell);
    }
    body.appendChild(row);
  }
}
form.addEventListener('input', render);
form.addEventListener('reset', () => setTimeout(render, 0));
form.addEventListener('submit', event => { event.preventDefault(); render(); });
render();
