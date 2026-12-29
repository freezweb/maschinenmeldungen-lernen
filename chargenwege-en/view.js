'use strict';
// © 2026 Anesda Nord. See ../NOTICE.md.
function mountLotViewEnglish(document, fixture, calculate) {
  const query = document.getElementById('charge');
  const direction = document.getElementById('richtung');
  const result = document.getElementById('ergebnis');
  const status = document.getElementById('status');
  const error = document.getElementById('fehler');
  const labels = { material: 'Material', zwischenprodukt: 'Intermediate product',
    fertigprodukt: 'Finished product', lieferung: 'Delivery' };
  for (const row of fixture.chargen) {
    const option = document.createElement('option');
    option.value = row.id;
    option.textContent = row.id + ' · ' + labels[row.art];
    query.append(option);
  }
  function invalidate() {
    result.hidden = true;
    error.hidden = true;
    status.textContent = 'Selection changed. Show the lot trace to calculate it.';
    document.getElementById('herkunft').replaceChildren();
    document.getElementById('verwendung').replaceChildren();
  }
  function renderRows(id, rows) {
    const container = document.getElementById(id);
    container.replaceChildren();
    for (const row of rows) {
      const item = document.createElement('li');
      item.textContent = row.id + ' · ' + labels[row.art];
      container.append(item);
    }
    if (!rows.length) {
      const item = document.createElement('li');
      item.textContent = 'No relationship is recorded. This proves neither missing origin nor lack of use.';
      container.append(item);
    }
  }
  function run() {
    invalidate();
    try {
      const answer = calculate(fixture, query.value, direction.value);
      const origins = answer.bekannte_herkunft;
      const uses = answer.bekannte_verwendung;
      document.getElementById('herkunft-bereich').hidden = !origins;
      document.getElementById('verwendung-bereich').hidden = !uses;
      if (origins) renderRows('herkunft', origins);
      if (uses) renderRows('verwendung', uses);
      document.getElementById('abfrage').textContent = answer.abfrage.id;
      status.textContent = 'Selection calculated. Completeness has not been proven.';
      result.hidden = false;
    } catch {
      status.textContent = 'No result created.';
      error.textContent = 'The selection or example relationships could not be checked. No partial result is shown.';
      error.hidden = false;
    }
  }
  function reset() {
    query.value = 'DEMO-ROH-A'; direction.value = 'vorwaerts';
    invalidate(); status.textContent = 'Example ready. Show the lot trace to calculate it.';
  }
  query.addEventListener('change', invalidate);
  direction.addEventListener('change', invalidate);
  document.getElementById('anzeigen').addEventListener('click', run);
  document.getElementById('zuruecksetzen').addEventListener('click', reset);
  reset();
  document.getElementById('anzeigen').disabled = false;
  document.getElementById('zuruecksetzen').disabled = false;
}
