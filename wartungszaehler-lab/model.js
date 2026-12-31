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
if (typeof module !== 'undefined') module.exports = {simulate};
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
  interval.addEventListener('change',render);variant.addEventListener('change',render);render();
}
