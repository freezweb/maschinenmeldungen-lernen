/* Fictional, offline decision exercise. No machine or ERP connection. */
(function (root) {
  'use strict';
  const scenarios = Object.freeze({
    timeout: { observation: 'M-42 reports 12 pieces for A-17. The reply timed out.', correct: 'pending', explanation: 'A timeout does not establish whether the ERP booked the quantity. Retain the original key and payload.' },
    matched: { observation: 'A reliable lookup finds M-42 with the same order and quantity.', correct: 'confirm', explanation: 'Record the target receipt. Do not book the quantity again.' },
    conflict: { observation: 'The same key is found with 15 pieces instead of 12.', correct: 'review', explanation: 'The payload conflicts. Investigate without overwriting or inventing a new key.' },
    unavailable: { observation: 'The ERP lookup is unavailable after the timeout.', correct: 'pending', explanation: 'The outcome remains unknown. Preserve the pending record and investigate.' },
    absent: { observation: 'A reliable lookup confirms absence under the agreed duplicate-handling contract.', correct: 'retry', explanation: 'Only under that contract may the original key and unchanged payload be retried.' }
  });
  const choices = Object.freeze({ pending: 'Keep pending', confirm: 'Record receipt', review: 'Investigate conflict', retry: 'Retry under the agreed contract' });
  function evaluate(scenario, choice) {
    if (!Object.hasOwn(scenarios, scenario) || !Object.hasOwn(choices, choice)) throw new Error('Invalid exercise selection');
    const item = scenarios[scenario];
    return { correct: choice === item.correct, explanation: item.explanation };
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { scenarios, choices, evaluate };
  if (typeof document === 'undefined') return;
  const selector = document.querySelector('#scenario');
  const observation = document.querySelector('#observation');
  const feedback = document.querySelector('#feedback');
  document.querySelector('#check').hidden = false;
  function show() {
    observation.textContent = scenarios[selector.value].observation;
    feedback.textContent = '';
    document.querySelectorAll('input[name="choice"]').forEach(input => { input.checked = false; });
  }
  selector.addEventListener('change', show);
  document.querySelector('#check').addEventListener('submit', event => {
    event.preventDefault();
    const selected = document.querySelector('input[name="choice"]:checked');
    if (!selected) return;
    const result = evaluate(selector.value, selected.value);
    feedback.textContent = (result.correct ? 'Correct. ' : 'Review your choice. ') + result.explanation;
  });
  show();
})(globalThis);
