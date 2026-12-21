'use strict';
const input = document.getElementById('input');
const status = document.getElementById('status');
const results = document.getElementById('results');
const scenario = document.getElementById('scenario');
const scenarioHelp = document.getElementById('scenario-help');
const scenarios = {
  standard: { help: 'Eine alte Revision und eine wiederholte Quittung werden getrennt bewertet.' },
  lost: { help: 'Nach einer verlorenen Antwort wird dieselbe Empfangs-ID erneut gemeldet. Die Wiederholung bestätigt keine Anwendung.',
    stages: [['R1','received'],['R1','received'],['R2','validated'],['R3','applied']] },
  conflict: { help: 'Eine ID wird für zwei verschiedene Stufen verwendet. Der Widerspruch darf den Stand nicht verändern.',
    stages: [['R1','received'],['R1','applied'],['R2','validated'],['R3','applied']] },
  gap: { help: 'Eine Anwendung wird vor der Prüfung gemeldet. Erst die fehlende Stufe ermöglicht die weitere Folge.',
    stages: [['R1','received'],['R2','applied'],['R3','validated'],['R4','applied']] }
};
const descriptions = {
  received: ['Empfangen', 'Der Auftrag wurde empfangen. Die Anwendung ist noch offen.'],
  validated: ['Geprüft', 'Die Prüfung wurde in der richtigen Reihenfolge quittiert.'],
  applied: ['Angewendet', 'Die Anwendung wurde in der richtigen Reihenfolge quittiert.'],
  duplicate: ['Wiederholung', 'Dieselbe Quittung ist bereits bekannt.'],
  conflict: ['ID-Konflikt', 'Dieselbe ID wurde mit anderem Inhalt verwendet.'],
  unknown_order_revision: ['Unbekannter Stand', 'Auftrag und Revision sind nicht hinterlegt.'],
  stale_revision: ['Veralteter Stand', 'Eine neuere Revision ist bereits bekannt.'],
  out_of_sequence: ['Reihenfolge prüfen', 'Die vorherige Stufe fehlt oder die Stufe wurde übersprungen.'],
  invalid: ['Ungültig', 'Kennung, Revision oder Stufe ist ungültig.']
};
function evaluate() {
  results.replaceChildren();
  try {
    if (input.value.length > 200000) throw new Error('Die Eingabe ist zu groß.');
    let data;
    try { data = JSON.parse(input.value); }
    catch { throw new Error('Das JSON ist syntaktisch ungültig.'); }
    if (!data || typeof data !== 'object') throw new Error('Ein JSON-Objekt wird erwartet.');
    const rows = globalThis.OrderReceipts.check(data.orders, data.receipts);
    for (const row of rows) {
      const item = document.createElement('li');
      const title = document.createElement('strong');
      const [label, detail] = descriptions[row.result] || descriptions.invalid;
      title.textContent = (row.id ? row.id + ' · ' : '') + label;
      const explanation = document.createElement('span');
      explanation.textContent = ' – ' + detail;
      item.append(title, explanation);
      results.append(item);
    }
    status.textContent = rows.length + ' Quittungen ausgewertet.';
  } catch (error) {
    status.textContent = 'Keine Auswertung: ' + error.message;
  }
}
function reset() {
  const selected = scenarios[scenario.value] || scenarios.standard;
  const data = selected.stages
    ? { orders: [{ order: 'DEMO-A', revision: 1 }],
        receipts: selected.stages.map(([id, stage]) => ({ id, order: 'DEMO-A', revision: 1, stage })) }
    : globalThis.AuftragsDemo;
  scenarioHelp.textContent = selected.help;
  input.value = JSON.stringify(data, null, 2);
  evaluate();
}
scenario.addEventListener('change', reset);
input.addEventListener('input', () => {
  results.replaceChildren();
  status.textContent = 'Eingabe geändert. Bitte erneut auswerten.';
});
document.getElementById('evaluate').addEventListener('click', evaluate);
document.getElementById('reset').addEventListener('click', reset);
scenario.value = 'standard';
reset();
