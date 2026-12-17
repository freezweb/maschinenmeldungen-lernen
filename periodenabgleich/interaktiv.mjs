import { reconcile } from './abgleich.mjs';

const row = (n, revision = 1, quantity = 1) => ({
  event: 'DEMO-E' + n, order: 'DEMO-A' + n, lot: 'DEMO-L' + n,
  period: 'DEMO-P1', unit: 'DEMO-STK', revision, quantity
});

export const descriptions = {
  baseline: 'Einige Meldungen fehlen auf einer Seite oder unterscheiden sich in der Menge.',
  equal: 'Beide Systeme führen denselben vollständigen Verlauf.',
  replay: 'Eine identische Wiederholung zählt im Beispiel nur einmal.',
  conflict: 'Dieselbe Revision enthält zwei unterschiedliche Mengen und muss geklärt werden.',
  gap: 'In der Fertigung fehlt Revision 2. Der Verlauf ist deshalb unvollständig.'
};

export function scenario(name) {
  const a = row(1, 1, 8), b = row(1, 2, 7);
  const cases = {
    baseline: { fertigung: [a, b, {...b}, row(2, 1, 3), row(3, 1, 4)],
      erp: [{...a}, {...b}, row(3, 1, 5), row(4, 1, 2)] },
    equal: { fertigung: [a, b], erp: [{...a}, {...b}] },
    replay: { fertigung: [a, b, {...b}], erp: [{...a}, {...b}] },
    conflict: { fertigung: [a, b, {...b, quantity: 6}], erp: [{...a}, {...b}] },
    gap: { fertigung: [a, row(1, 3, 6)], erp: [{...a}, {...b}, row(1, 3, 6)] }
  };
  if (!Object.hasOwn(cases, name)) throw new Error('Unbekanntes Beispielszenario');
  return { kind: 'HYPOTHETISCH', ...cases[name] };
}

function show(name) {
  const result = reconcile(scenario(name));
  document.getElementById('demo-description').textContent = descriptions[name];
  const table = document.createElement('table');
  const caption = document.createElement('caption');
  caption.textContent = 'Ergebnis des gewählten Beispiels';
  table.append(caption);
  const header = table.createTHead().insertRow();
  for (const title of ['Ereignis', 'Fertigung', 'ERP', 'Ergebnis']) {
    const th = document.createElement('th');
    th.scope = 'col'; th.textContent = title; header.append(th);
  }
  const body = table.createTBody();
  const format = r => r ? 'Revision ' + r.revision + ', Menge ' + r.quantity : 'Fehlt';
  for (const item of result) {
    const tr = body.insertRow();
    for (const value of [item.event, format(item.fertigung), format(item.erp), item.status]) {
      tr.insertCell().textContent = value;
    }
  }
  document.getElementById('demo-result').replaceChildren(table);
}

if (typeof document !== 'undefined') {
  const select = document.getElementById('scenario');
  select.addEventListener('change', () => show(select.value));
  document.getElementById('reset-demo').addEventListener('click', () => {
    select.value = 'baseline'; show(select.value);
  });
  show(select.value);
}
