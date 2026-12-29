(function () {
  'use strict';
  const section = document.getElementById('bericht');
  const info = document.getElementById('bericht-info');
  const body = document.getElementById('bericht-body');
  const download = document.getElementById('bericht-download');
  let current = null;
  function clear() {
    current = null;
    section.hidden = true;
    download.disabled = true;
    body.replaceChildren();
    info.textContent = '';
  }
  function show(rows) {
    clear();
    current = rows;
    const s = GutmengenBericht.summary(rows);
    info.textContent = s.total + ' Meldungen · ' + s.matching + ' übereinstimmend · ' + s.open + ' zur Klärung';
    const fragment = document.createDocumentFragment();
    for (const row of rows) {
      const tr = document.createElement('tr');
      for (const value of [row.eventId, row.status, row.issues.join(' · ') || '—',
          row.machine ? row.machine.good : '—', row.erp ? row.erp.good : '—']) {
        const td = document.createElement('td');
        td.textContent = String(value);
        tr.appendChild(td);
      }
      fragment.appendChild(tr);
    }
    body.appendChild(fragment);
    section.hidden = false;
    download.disabled = rows.length === 0;
  }
  download.onclick = () => {
    if (!current || !current.length) return;
    const url = URL.createObjectURL(new Blob([GutmengenBericht.csv(current)], {type:'text/csv;charset=utf-8'}));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'gutmengen-bericht.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  window.GutmengenBerichtUI = {show, clear};
  clear();
})();
