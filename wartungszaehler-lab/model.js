'use strict';
function simulate(interval, variant) {
  if (![50,100,150].includes(interval) || !['duplicate','late','conflict'].includes(variant)) throw Error('Ungültige Variante');
  const extra = {duplicate:{id:'B',hours:105},late:{id:'C',hours:90},conflict:{id:'B',hours:106}}[variant];
  const events = [{id:'A',hours:80},{id:'B',hours:105},extra,{id:'D',hours:205}];
  const seen = new Map(), suggestions = [];
  let high = 0;
  const rows = events.map(({id,hours}) => {
    let status, added = 0;
    if (seen.has(id)) status = seen.get(id) === hours ? 'Wiederholung' : 'Konflikt zur Prüfung';
    else {
      seen.set(id,hours);
      status = hours < high ? 'Verspätet' : 'Angenommen';
      for (let t=(Math.floor(high/interval)+1)*interval;t<=hours;t+=interval) {suggestions.push(t); added++;}
      high = Math.max(high,hours);
    }
    return {id,hours,status,added};
  });
  return {rows,high,suggestions};
}
function toCsv(result, interval, variant) {
  // All fields originate in the fixed simulation, never in user-supplied text.
  if (![50,100,150].includes(interval) || !['duplicate','late','conflict'].includes(variant)) throw Error('Ungültige Variante');
  const quote = value => '"' + String(value).replace(/"/g, '""') + '"';
  return [['datenart','intervall_stunden','variante','meldung','stunden','pruefung','neue_vorschlaege'],
    ...result.rows.map(r => ['fiktiv',interval,variant,r.id,r.hours,r.status,r.added])]
    .map(row => row.map(quote).join(';')).join('\r\n') + '\r\n';
}
if (typeof module !== 'undefined') module.exports = {simulate,toCsv};
if (typeof document !== 'undefined') {
  const interval=document.getElementById('interval'), variant=document.getElementById('variant');
  const render=() => {
    const r=simulate(Number(interval.value),variant.value);
    document.getElementById('result').textContent='Höchster Stand: '+r.high+' h. Wartungsvorschläge bei: '+(r.suggestions.join(', ') || 'keinem Intervall')+' h.';
    document.getElementById('rows').replaceChildren(...r.rows.map(row => {
      const tr=document.createElement('tr');
      for (const v of [row.id,row.hours,row.status,row.added]) {const td=document.createElement('td');td.textContent=v;tr.append(td);}
      return tr;
    }));
  };
  const button=document.getElementById('export');
  if (button) {
  button.addEventListener('click',() => {
    const n=Number(interval.value), v=variant.value;
    const blob=new Blob(['\ufeff',toCsv(simulate(n,v),n,v)],{type:'text/csv;charset=utf-8'});
    const url=URL.createObjectURL(blob), a=document.createElement('a');
    a.href=url;a.download='wartungszaehler-beispiel.csv';document.body.append(a);a.click();a.remove();
    setTimeout(() => URL.revokeObjectURL(url),1000);
  });
  button.disabled=false;
  }
  interval.addEventListener('change',render);variant.addEventListener('change',render);render();
}
