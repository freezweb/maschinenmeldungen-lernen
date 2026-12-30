'use strict';
function simulate(order, batch) {
  if (!['out','in'].includes(order) || !['A','B'].includes(batch)) throw Error('Ungültige Variante');
  const balances = {A:5, B:0};
  const outgoing = {id:'Entnahme', batch:'A', qty:-7};
  const incoming = {id:'Zugang', batch, qty:7};
  const rows = (order === 'out' ? [outgoing,incoming] : [incoming,outgoing]).map(v => {
    balances[v.batch] += v.qty;
    return {...v, after:balances[v.batch]};
  });
  return {rows, balances, findings:rows.filter(r => r.after < 0).length};
}
if (typeof module !== 'undefined') module.exports = {simulate};
if (typeof document !== 'undefined') {
  const order = document.getElementById('order'), batch = document.getElementById('batch');
  const render = () => {
    const r = simulate(order.value, batch.value);
    document.getElementById('result').textContent =
      'Endbestand A: ' + r.balances.A + ' g, B: ' + r.balances.B + ' g. Unterdeckungsbefunde: ' + r.findings + '.';
    const body = document.getElementById('rows');
    body.replaceChildren(...r.rows.map(row => {
      const tr = document.createElement('tr');
      for (const value of [row.id, row.batch, (row.qty > 0 ? '+' : '') + row.qty + ' g', row.after + ' g']) {
        const td = document.createElement('td'); td.textContent = value; tr.append(td);
      }
      return tr;
    }));
  };
  order.addEventListener('change', render); batch.addEventListener('change', render); render();
}
