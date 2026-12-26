const el = id => document.getElementById(id);
let state, now, history;
function render(message) {
  const age = Number(el('age').value);
  el('clock').textContent = String(now);
  el('shared').textContent = String(state.sharedTime ?? '–');
  for (const name of ['A', 'B']) {
    const p = state.points[name];
    el('point' + name).textContent = p
      ? `Wert ${p.value ?? '–'} · zuletzt gut ${p.lastGood ?? '–'} ms · ${p.quality} · ${Freshness.usable(p, now, age) ? 'verwendbar' : 'nicht verwendbar'}`
      : 'Kein Wert';
  }
  el('message').textContent = message;
  el('history').textContent = history.join('\n');
}
function reset() {
  state = Freshness.example(); now = 3000;
  history = ['1000 ms: A=10, B=17', '3000 ms: nur A=42 aktualisiert'];
  el('age').value = '1000';
  render('B ist bereits zu alt. Der gemeinsame Zeitstempel allein zeigt das nicht.');
}
function event(point, quality) {
  const value = Number(el('value').value);
  try {
    Freshness.apply(state, { point, at:now, quality, value });
    history.push(`${now} ms: ${point} ${quality === 'good' ? '= ' + value : 'Timeout'}`);
    render('Ereignis verarbeitet.');
  } catch (e) { render('Abgewiesen: ' + e.message); }
}
el('advance').onclick = () => { now += 1000; render('Zeit um 1000 ms erhöht.'); };
for (const name of ['A', 'B']) {
  el('good' + name).onclick = () => event(name, 'good');
  el('timeout' + name).onclick = () => event(name, 'timeout');
}
el('age').onchange = () => render('Altersgrenze neu geprüft.');
el('reset').onclick = reset;
reset();
