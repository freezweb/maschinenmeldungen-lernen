(function () {
  'use strict';
  const input = document.getElementById('input');
  const status = document.getElementById('status');
  const results = document.getElementById('results');
  const scenario = document.getElementById('scenario');
  const help = document.getElementById('scenario-help');
  const scenarios = {
    standard: { help: 'An old revision and a repeated receipt are assessed separately.' },
    lost: { help: 'After a lost response the same receipt ID is reported again. A duplicate does not confirm application.',
      stages: [['R1','received'],['R1','received'],['R2','validated'],['R3','applied']] },
    conflict: { help: 'One ID is used for two different stages. The conflict must not change the state.',
      stages: [['R1','received'],['R1','applied'],['R2','validated'],['R3','applied']] },
    gap: { help: 'Application is reported before validation. The missing stage must be supplied first.',
      stages: [['R1','received'],['R2','applied'],['R3','validated'],['R4','applied']] }
  };
  const descriptions = {
    received: ['Received', 'The order was received. Application is still unconfirmed.'],
    validated: ['Validated', 'Validation was acknowledged in the correct order.'],
    applied: ['Applied', 'Application was acknowledged in the correct order.'],
    duplicate: ['Duplicate', 'This receipt is already known.'],
    conflict: ['ID conflict', 'The same ID was used with different content.'],
    unknown_order_revision: ['Unknown revision', 'The order and revision are not recorded.'],
    stale_revision: ['Stale revision', 'A newer revision is already known.'],
    out_of_sequence: ['Check sequence', 'The previous stage is missing or was skipped.'],
    invalid: ['Invalid', 'The ID, revision or stage is invalid.']
  };
  const errors = {
    'Erwartet werden höchstens 100 Aufträge und 500 Quittungen.': 'At most 100 orders and 500 receipts are supported.',
    'Ungültiger Auftragsstand.': 'Invalid order revision.',
    'Auftragsstand doppelt definiert.': 'Duplicate order revision.'
  };
  function evaluate() {
    results.replaceChildren();
    try {
      if (input.value.length > 200000) throw new Error('Input is too large.');
      let data;
      try { data = JSON.parse(input.value); }
      catch { throw new Error('Invalid JSON syntax.'); }
      if (!data || typeof data !== 'object') throw new Error('A JSON object is required.');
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
      status.textContent = rows.length + ' receipts checked.';
    } catch (error) {
      const own = ['Input is too large.', 'Invalid JSON syntax.', 'A JSON object is required.'];
      status.textContent = 'No result: ' + (errors[error.message] || (own.includes(error.message) ? error.message : 'Invalid order or receipt data.'));
    }
  }
  function reset() {
    const selected = scenarios[scenario.value] || scenarios.standard;
    const data = selected.stages
      ? { orders: [{ order: 'DEMO-A', revision: 1 }],
          receipts: selected.stages.map(([id, stage]) => ({ id, order: 'DEMO-A', revision: 1, stage })) }
      : globalThis.AuftragsDemo;
    help.textContent = selected.help;
    input.value = JSON.stringify(data, null, 2);
    evaluate();
  }
  scenario.addEventListener('change', reset);
  input.addEventListener('input', () => {
    results.replaceChildren();
    status.textContent = 'Input changed. Run the check again.';
  });
  document.getElementById('evaluate').addEventListener('click', evaluate);
  document.getElementById('reset').addEventListener('click', reset);
  scenario.value = 'standard';
  reset();
})();
