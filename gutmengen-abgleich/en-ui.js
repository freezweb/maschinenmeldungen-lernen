(function () {
  'use strict';
  const el = id => document.getElementById(id);
  const row = {eventId:'E-1',order:'A-1',version:1,total:60,good:58,scrap:2,rework:0};
  let current = null, attempt = 0;
  function clear() {
    current = null; el('report').hidden = true; el('download').disabled = true;
    el('report-body').replaceChildren(); el('info').textContent = ''; el('result').textContent = '';
  }
  function show(data) {
    clear(); current = data;
    const summary = GutmengenBericht.summary(data);
    el('info').textContent = summary.total + ' reports · ' + summary.matching + ' matching · ' + summary.open + ' for review';
    const translated = QuantityEnglish.rows(data);
    el('result').textContent = JSON.stringify(translated,null,2);
    for (const r of translated) {
      const tr = document.createElement('tr');
      for (const v of [r.eventId,r.status,r.issues.join(' · ') || '—',r.machine?.good ?? '—',r.erp?.good ?? '—']) {
        const td = document.createElement('td'); td.textContent = String(v); tr.appendChild(td);
      }
      el('report-body').appendChild(tr);
    }
    el('report').hidden = false; el('download').disabled = !data.length;
  }
  function fail(e) { clear(); el('result').textContent = 'Check stopped: ' + QuantityEnglish.translate(e.message); }
  function run() {
    attempt++;
    try { show(GutmengenAbgleich.pruefe(JSON.parse(el('input').value))); }
    catch (e) { fail(e instanceof SyntaxError ? Error('Invalid JSON') : e); }
  }
  function reset() {
    el('input').value = JSON.stringify({machine:[row,row],erp:[{...row,good:60,scrap:0}]},null,2); run();
  }
  el('input').oninput = () => { attempt++; clear(); };
  el('run').onclick = run; el('reset').onclick = reset;
  const m = el('machine-file'), e = el('erp-file');
  m.onchange = e.onchange = () => { attempt++; clear(); };
  el('csv-run').onclick = async () => {
    const n = ++attempt, a = m.files[0], b = e.files[0];
    try {
      if (!a || !b || a.size > 1048576 || b.size > 1048576) throw Error('Select two CSV files up to 1 MiB each');
      const [x,y] = await Promise.all([a.text(),b.text()]);
      if (n === attempt) show(GutmengenAbgleich.pruefe({machine:GutmengenCSV.parse(x),erp:GutmengenCSV.parse(y)}));
    } catch (err) { if (n === attempt) fail(err); }
  };
  el('download').onclick = () => {
    if (!current?.length) return;
    const url = URL.createObjectURL(new Blob([QuantityEnglish.csv(current,GutmengenBericht)],{type:'text/csv;charset=utf-8'}));
    const a = document.createElement('a'); a.href = url; a.download = 'quantity-report.csv';
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url),1000);
  };
  function stagesRun() {
    try { el('stages-result').textContent = JSON.stringify(QuantityEnglish.stages(JSON.parse(el('stages').value),Arbeitsgaenge),null,2); }
    catch (err) { el('stages-result').textContent = 'Check stopped: ' + (err instanceof SyntaxError ? 'Invalid JSON' : QuantityEnglish.translate(err.message)); }
  }
  function stagesReset() {
    el('stages').value = JSON.stringify({order:'A-1',unit:'pieces',start:10,operations:[
      {id:'A',input:10,good:10,scrap:0,open:0},{id:'B',input:10,good:8,scrap:2,open:0}
    ]},null,2); stagesRun();
  }
  el('stages-run').onclick = stagesRun; el('stages-reset').onclick = stagesReset;
  reset(); stagesReset();
})();
