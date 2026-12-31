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
  function parseCsv(text) {
    if (typeof text !== 'string' || text.length > 4096) throw new Error('csv');
    const lines = text.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').replace(/\n$/, '').split('\n');
    if (lines.length !== 2 || lines[0] !== csv({total:1,good:1,rejected:0,pending:0,unitCents:0}).split('\r\n')[0])
      throw new Error('csv');
    const cells = lines[1].split(',');
    if (cells.length !== 10 || !cells.slice(0,5).every(s => /^(0|[1-9]\d{0,6})$/.test(s))) throw new Error('csv');
    const [total,good,rejected,pending,unitCents] = cells.slice(0,5).map(Number);
    const value = {total,good,rejected,pending,unitCents};
    if (csv(value).split('\r\n')[1] !== lines[1]) throw new Error('csv');
    return value;
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = {calculate, cents, csv, parseCsv};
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
  let importGeneration = 0;
  el('calculate').addEventListener('click', run);
  el('import').addEventListener('change', async () => {
    const generation = ++importGeneration;
    const input = el('import'), file = input.files && input.files[0];
    if (!file) return;
    try {
      if (file.size > 4096) throw new Error('csv');
      const v = parseCsv(await file.text());
      if (generation !== importGeneration) return;
      for (const k of ['total','good','rejected','pending']) el(k).value = String(v[k]);
      el('price').value = Math.floor(v.unitCents / 100) + '.' + String(v.unitCents % 100).padStart(2,'0');
      run();
      el('import-status').textContent = en ? 'CSV loaded locally.' : 'CSV lokal geladen.';
    } catch (e) {
      if (generation !== importGeneration) return;
      el('import-status').textContent = en ? 'Invalid comparison CSV; inputs unchanged.' :
        'Ungültige Vergleichs-CSV. Eingaben unverändert.';
    } finally { if (generation === importGeneration) input.value = ''; }
  });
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
    ++importGeneration;
    el('import').value = '';
    el('import-status').textContent = '';
    for (const [id, value] of Object.entries({total:120, good:108, rejected:8, pending:4, price:'42.50'})) el(id).value = String(value);
    run();
  });
  run();
})();
