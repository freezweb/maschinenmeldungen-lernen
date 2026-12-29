'use strict';
const demo = [
  {event_id:'E-101',machine:'M-03',order:'A-42',lot:'L-7',local_time:'2026-10-25T02:15:00',offset:'+02:00'},
  {event_id:'E-102',machine:'M-03',order:'A-42',lot:'L-7',local_time:'2026-10-25T02:15:00',offset:'+01:00'},
  {event_id:'E-103',machine:'M-03',order:'A-42',lot:'L-7',local_time:'2026-10-25T02:15:00'},
  {event_id:'E-104',machine:'M-04',order:'A-43',lot:'L-8',local_time:'2026-03-29T02:15:00'}
];
const labels = {resolved:'Eindeutig', ambiguous:'Mehrdeutig', nonexistent:'Ortszeit existiert nicht',
  offset_mismatch:'Offset passt nicht', invalid:'Ungültiges Format oder Datum'};
const input = document.getElementById('input'), results = document.getElementById('results');
const status = document.getElementById('status'), save = document.getElementById('save');
let output = null, revision = 0;
function check() {
  revision++;
  results.replaceChildren(); output = null; save.disabled = true;
  try {
    const rows = Schichtzeit.review(JSON.parse(input.value));
    for (const r of rows) {
      const tr = document.createElement('tr'), t = r.time_review;
      const values = [r.event_id || '—', [r.order,r.lot].filter(Boolean).join(' / ') || '—',
        (r.local_time || '—') + (r.offset ? ' ' + r.offset : ''), labels[t.status],
        t.utc || t.candidates.map(c => c.utc + ' (' + c.offset + ')').join(' / ') || '—'];
      for (const value of values) {
        const td = document.createElement('td'); td.textContent = String(value); tr.append(td);
      }
      results.append(tr);
    }
    output = rows; save.disabled = false;
    status.textContent = rows.length + ' Zeilen geprüft. ' +
      rows.filter(r => r.time_review.status !== 'resolved').length + ' bleiben zu klären.';
  } catch (_) { status.textContent = 'Ungültiges JSON oder ungültige Liste (maximal 1000 Zeilen).'; }
}
function reset() { input.value = JSON.stringify(demo,null,2); check(); }
input.addEventListener('input', () => { revision++; output = null; save.disabled = true; status.textContent = 'Eingabe geändert. Bitte erneut prüfen.'; });
document.getElementById('check').addEventListener('click', check);
document.getElementById('reset').addEventListener('click', reset);
document.getElementById('csv-file').addEventListener('change', async event => {
  const file = event.target.files[0];
  if (!file) return;
  const ticket = ++revision;
  event.target.value = '';
  output = null; save.disabled = true;
  status.textContent = 'CSV wird gelesen.';
  try {
    if (file.size > 1000000) throw new Error('Datei zu groß');
    const text = new TextDecoder('utf-8', { fatal: true }).decode(await file.arrayBuffer());
    if (ticket !== revision) return;
    const rows = SchichtzeitCSV.parse(text);
    input.value = JSON.stringify(rows, null, 2);
    check();
  } catch (error) {
    if (ticket !== revision) return;
    output = null; save.disabled = true;
    status.textContent = 'CSV nicht übernommen. Bitte Format und UTF-8 prüfen.';
  }
});
save.addEventListener('click', () => {
  if (!output) return;
  const url = URL.createObjectURL(new Blob([JSON.stringify(output,null,2)], {type:'application/json'}));
  const a = document.createElement('a'); a.href = url; a.download = 'schichtzeit-pruefergebnis.json'; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
reset();
