(function () {
  'use strict';
  const sample = 'zeit_ms;maschine;auftrag;anzeige;konfidenz\n' +
    '0;M-01;A-17;00124;93\n500;M-01;A-17;00124;92\n1000;M-01;A-17;00124;94\n' +
    '1500;M-01;A-17;00124;95\n2000;M-01;A-17;0012?;41\n' +
    '2500;M-01;A-17;00125;90\n3000;M-01;A-17;00125;91\n3500;M-01;A-17;00125;92\n' +
    '4000;M-01;A-18;00125;95\n4500;M-01;A-18;00125;94\n5000;M-01;A-18;00125;94\n4900;M-01;A-18;00126;91\n';
  const input = document.getElementById('data'), body = document.getElementById('results');
  const status = document.getElementById('status');
  function check() {
    body.replaceChildren();
    try {
      const rows = OcrPruefung.evaluate(OcrPruefung.parseCsv(input.value));
      for (const r of rows) {
        const tr = document.createElement('tr');
        for (const value of [r.row, r.machine + ' / ' + r.order, r.value, r.status, r.reason]) {
          const td = document.createElement('td'); td.textContent = String(value); tr.append(td);
        }
        body.append(tr);
      }
      status.textContent = rows.length + ' Zeilen geprüft. Keine Buchung ausgelöst.';
    } catch (e) { status.textContent = e.message; }
  }
  document.getElementById('sample').addEventListener('click', () => { input.value = sample; check(); });
  document.getElementById('check').addEventListener('click', check);
  input.value = sample; check();
})();
