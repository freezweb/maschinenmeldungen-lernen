(function () {
  'use strict';
  const labels = {
    from: 'Capture data from production',
    to: 'Send orders or instructions to production',
    batch: 'Associate material batches and shipments',
    other: 'Other workflow'
  };
  function buildBrief(values) {
    const flows = Object.keys(labels).filter(key => (values.flow || []).includes(key));
    const clean = value => String(value || '').trim() || 'To be clarified';
    if (!String(values.process || '').trim() || !String(values.outcome || '').trim() ||
        !String(values.acceptance || '').trim() || !flows.length) {
      throw new Error('Describe the workflow, outcome, data flows and acceptance criterion.');
    }
    return [
      'Production software project start', '',
      'Current workflow: ' + clean(values.process),
      'Desired outcome: ' + clean(values.outcome),
      'Data flows: ' + flows.map(key => labels[key]).join('; '),
      'Systems / documents involved: ' + clean(values.systems),
      'Handling incomplete data: ' + clean(values.exception),
      'Acceptance criterion: ' + clean(values.acceptance),
      'People to involve: ' + clean(values.owner), '',
      'Scope, technical access and costs need to be clarified before a quotation.'
    ].join('\n');
  }
  function buildStructured(values) {
    buildBrief(values); // Apply the same required-field and flow validation.
    const clean = key => String(values[key] || '').trim();
    return {
      schemaVersion: 1,
      workflow: clean('process'), outcome: clean('outcome'),
      flows: Object.keys(labels).filter(key => (values.flow || []).includes(key)),
      systems: clean('systems'), exception: clean('exception'),
      acceptance: clean('acceptance'), owner: clean('owner')
    };
  }
  function inquiryUrl(flows) {
    const production = flows.includes('from') || flows.includes('to');
    const batch = flows.includes('batch');
    const example = batch ? (production ? 'beide' : 'charge') : (production ? 'produktion' : null);
    return 'https://anesda-nord.de/projektanfrage?lang=en&thema=software' +
      (example ? '&beispiel=' + example : '') +
      '&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware-projektstart';
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = {buildBrief, buildStructured, inquiryUrl};
  if (typeof document === 'undefined') return;
  const form = document.getElementById('brief-form');
  const result = document.getElementById('result');
  const preview = document.getElementById('preview');
  const error = document.getElementById('flow-error');
  let currentValues = null;
  function clearResult() {
    currentValues = null;
    result.hidden = true; preview.value = ''; error.hidden = true;
    document.body.classList.remove('printing-brief'); document.getElementById('print-brief').textContent = '';
  }
  form.addEventListener('input', clearResult);
  form.addEventListener('reset', clearResult);
  document.getElementById('example').addEventListener('click', () => {
    form.elements.process.value = 'A fictional factory copies partial quantities from a shift list.';
    form.elements.outcome.value = 'Trace the order and material batch for each partial quantity.';
    form.elements.systems.value = 'ERP, production station and inventory list';
    form.elements.exception.value = 'Refer missing batch links for review.';
    form.elements.acceptance.value = 'A repeated event does not increase the quantity twice.';
    form.elements.owner.value = 'Production planning and inventory';
    form.querySelectorAll('[name="flow"]').forEach(el => { el.checked = ['from','to','batch'].includes(el.value); });
    clearResult();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const values = Object.fromEntries(data.entries());
    values.flow = data.getAll('flow');
    try { preview.value = buildBrief(values); } catch (problem) {
      error.textContent = problem.message; error.hidden = false; return;
    }
    currentValues = values;
    document.getElementById('inquiry').href = inquiryUrl(values.flow);
    result.hidden = false;
    result.scrollIntoView({block:'nearest'});
  });
  const printBrief = document.getElementById('print-brief');
  function finishPrint() {
    document.body.classList.remove('printing-brief'); printBrief.textContent = '';
  }
  window.addEventListener('afterprint', finishPrint);
  document.getElementById('print').addEventListener('click', () => {
    if (result.hidden || !preview.value) return;
    printBrief.textContent = preview.value;
    document.body.classList.add('printing-brief');
    try { window.print(); } catch (error) { finishPrint(); throw error; }
  });
  document.getElementById('download-json').addEventListener('click', () => {
    if (result.hidden || !currentValues) return;
    const json = JSON.stringify(buildStructured(currentValues), null, 2) + '\n';
    const url = URL.createObjectURL(new Blob([json], {type:'application/json;charset=utf-8'}));
    const link = document.createElement('a');
    link.href = url; link.download = 'production-software-project-start.json'; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  document.getElementById('download').addEventListener('click', () => {
    if (result.hidden || !preview.value) return;
    const url = URL.createObjectURL(new Blob([preview.value], {type:'text/plain;charset=utf-8'}));
    const link = document.createElement('a');
    link.href = url; link.download = 'production-software-project-start.txt'; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  document.getElementById('brief-controls').disabled = false;
  document.getElementById('brief-fallback').hidden = true;
})();
