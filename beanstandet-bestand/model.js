(function () {
  'use strict';
  function calculate({total, good, rejected, pending, unitCents}) {
    for (const n of [total, good, rejected, pending, unitCents]) {
      if (!Number.isSafeInteger(n) || n < 0 || n > 1000000) throw new Error('range');
    }
    if (!total || good + rejected + pending !== total) throw new Error('balance');
    const processed = good + rejected;
    return {
      processed, goodValue: good * unitCents, rejectedValue: rejected * unitCents,
      processedValue: processed * unitCents,
      lossScenarioUnitCents: good ? processed * unitCents / good : null
    };
  }
  function cents(value) {
    const match = /^(\d{1,5})(?:[.,](\d{1,2}))?$/.exec(String(value).trim());
    if (!match) throw new Error('price');
    return Number(match[1]) * 100 + Number((match[2] || '').padEnd(2, '0'));
  }
  function csv(v) {
    const r = calculate(v);
    const header = ['total_units','good_units','rejected_units','pending_units','unit_incoming_cents',
      'good_value_cents','rejected_value_cents','processed_value_cents',
      'loss_scenario_numerator_cents','loss_scenario_denominator_units'];
    const values = [v.total,v.good,v.rejected,v.pending,v.unitCents,r.goodValue,r.rejectedValue,
      r.processedValue,r.lossScenarioUnitCents === null ? '' : r.processedValue,
      r.lossScenarioUnitCents === null ? '' : v.good];
    return header.join(',') + '\r\n' + values.join(',') + '\r\n';
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = {calculate, cents, csv};
  if (typeof document === 'undefined') return;
  const en = document.documentElement.lang === 'en';
  const el = id => document.getElementById(id);
  const money = n => new Intl.NumberFormat(en ? 'en-IE' : 'de-DE',
    {style:'currency', currency:'EUR', minimumFractionDigits:2, maximumFractionDigits:4}).format(n / 100);
  function readValues() {
      const integer = id => {
        const s = el(id).value.trim();
        if (!/^\d+$/.test(s)) throw new Error('range');
        return Number(s);
      };
      return {total:integer('total'), good:integer('good'), rejected:integer('rejected'),
        pending:integer('pending'), unitCents:cents(el('price').value)};
  }
  function run() {
    const result = el('result'); result.replaceChildren();
    try {
      const v = readValues();
      const r = calculate(v);
      el('export').disabled = false;
      const lines = en ? [
        'Completed quantity including rejected: ' + r.processed,
        'Good items at incoming value: ' + money(r.goodValue),
        'Rejected items retained separately: ' + money(r.rejectedValue),
        'Combined value of processed items: ' + money(r.processedValue),
        'If rejected items were treated as total loss and all value allocated to good items: ' +
          (r.lossScenarioUnitCents === null ? 'no good items to allocate to' : money(r.lossScenarioUnitCents) + ' per good item')
      ] : [
        'Bearbeitet einschließlich beanstandeter Teile: ' + r.processed,
        'Gutmenge zum Eingangswert: ' + money(r.goodValue),
        'Getrennt erfasste beanstandete Menge: ' + money(r.rejectedValue),
        'Gesamtwert der bearbeiteten Teile: ' + money(r.processedValue),
        'Falls die beanstandeten Teile vollständig als Verlust gelten und der Wert auf die Gutteile verteilt wird: ' +
          (r.lossScenarioUnitCents === null ? 'keine Gutteile für die Verteilung' : money(r.lossScenarioUnitCents) + ' je Gutteil')
      ];
      const list = document.createElement('ul');
      for (const line of lines) { const li = document.createElement('li'); li.textContent = line; list.append(li); }
      result.append(list);
    } catch (e) {
      el('export').disabled = true;
      result.textContent = en ? 'Check nonnegative whole quantities, price and the quantity balance.' :
        'Bitte ganze nichtnegative Mengen, Preis und Mengensumme prüfen.';
    }
  }
  el('calculate').addEventListener('click', run);
  el('export').addEventListener('click', () => {
    try {
      const data = csv(readValues());
      const url = URL.createObjectURL(new Blob([data], {type:'text/csv;charset=utf-8'}));
      const link = document.createElement('a');
      link.href = url; link.download = 'rejected-stock-comparison.csv'; link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (e) { run(); }
  });
  el('reset').addEventListener('click', () => {
    for (const [id, value] of Object.entries({total:120, good:108, rejected:8, pending:4, price:'42.50'})) el(id).value = String(value);
    run();
  });
  run();
})();
