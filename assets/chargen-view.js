'use strict';
// © 2026 Anesda Nord UG (haftungsbeschränkt). Siehe ../NOTICE.md.
function mountLotView(document, fixture, calculate) {
  const query = document.getElementById('charge');
  const direction = document.getElementById('richtung');
  const result = document.getElementById('ergebnis');
  const status = document.getElementById('status');
  const error = document.getElementById('fehler');
  const labels = { material: 'Material', zwischenprodukt: 'Zwischenprodukt', fertigprodukt: 'Fertigprodukt', lieferung: 'Lieferung' };
  for (const row of fixture.chargen) {
    const option = document.createElement('option');
    option.value = row.id;
    option.textContent = row.id + ' · ' + labels[row.art];
    query.append(option);
  }
  function invalidate() {
    result.hidden = true;
    error.hidden = true;
    status.textContent = 'Auswahl geändert. Bitte Chargenweg anzeigen.';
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
      item.textContent = 'Keine Beziehung angegeben. Das belegt weder eine fehlende Herkunft noch eine fehlende Verwendung.';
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
      status.textContent = 'Auswahl berechnet. Vollständigkeit nicht bewiesen.';
      result.hidden = false;
    } catch {
      status.textContent = 'Kein Ergebnis erstellt.';
      error.textContent = 'Die Auswahl oder die Beispielbeziehungen konnten nicht geprüft werden. Es wird kein Teilergebnis angezeigt.';
      error.hidden = false;
    }
  }
  function reset() {
    query.value = 'DEMO-ROH-A'; direction.value = 'vorwaerts';
    invalidate(); status.textContent = 'Beispiel bereit. Bitte Chargenweg anzeigen.';
  }
  query.addEventListener('change', invalidate);
  direction.addEventListener('change', invalidate);
  document.getElementById('anzeigen').addEventListener('click', run);
  document.getElementById('zuruecksetzen').addEventListener('click', reset);
  reset();
  document.getElementById('anzeigen').disabled = false;
  document.getElementById('zuruecksetzen').disabled = false;
}
