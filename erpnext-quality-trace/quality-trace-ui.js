'use strict';

const example = {
  movements: [
    {name:'Bewegung A', reference_type:'Stock Entry', reference_name:'STE-001', item_code:'Teil-A', batch_no:'CH-01'},
    {name:'Bewegung B', reference_type:'Stock Entry', reference_name:'STE-002', item_code:'Teil-A', batch_no:''},
    {name:'Bewegung C', reference_type:'Stock Entry', reference_name:'STE-003', item_code:'Teil-A', batch_no:'CH-02'}
  ],
  inspections: [
    {name:'QI-001', reference_type:'Stock Entry', reference_name:'STE-001', item_code:'Teil-A', batch_no:'CH-01', status:'Accepted', docstatus:1},
    {name:'QI-002', reference_type:'Stock Entry', reference_name:'STE-001', item_code:'Teil-A', batch_no:'CH-01', status:'Rejected', docstatus:2}
  ]
};

const input = document.getElementById('input');
const results = document.getElementById('results');
const error = document.getElementById('error');
const labels = {incomplete_reference:'Referenz unvollständig', linked_for_review:'Zur Prüfung zugeordnet', no_exact_link:'Kein exakter Verweis'};
function review() {
  results.replaceChildren();
  error.textContent = '';
  try {
    if (input.value.length > 1000000) throw new Error('Eingabe zu groß.');
    const data = JSON.parse(input.value);
    if (!data || !Array.isArray(data.movements) || !Array.isArray(data.inspections) ||
        data.movements.length > 10000 || data.inspections.length > 10000)
      throw new Error('Zwei Listen mit höchstens 10.000 Einträgen werden benötigt.');
    if (data.movements.length * data.inspections.length > 100000)
      throw new Error('Beispiel für die lokale Darstellung zu groß.');
    const rows = linkInspections(data.movements, data.inspections);
    for (const row of rows) {
      const tr = document.createElement('tr');
      const values = [row.movement ?? 'Ohne Kennung', labels[row.state],
        row.inspections.map(i => [i.name, i.status ?? 'Status fehlt', 'docstatus ' + (i.docstatus ?? 'offen')].join(' · ')).join('\n') || '—'];
      for (const value of values) {
        const td = document.createElement('td');
        td.textContent = String(value);
        td.style.whiteSpace = 'pre-line';
        tr.append(td);
      }
      results.append(tr);
    }
    if (!rows.length) error.textContent = 'Keine Bewegungen vorhanden.';
  } catch (e) {
    error.textContent = e instanceof SyntaxError ? 'Ungültiges JSON. Bitte die Eingabe prüfen.' : 'Eingabe prüfen. Höchstens 10.000 Einträge je Liste und 100.000 mögliche Paarungen.';
  }
}
function reset() { input.value = JSON.stringify(example, null, 2); review(); }
document.getElementById('check').addEventListener('click', review);
document.getElementById('reset').addEventListener('click', reset);
reset();
