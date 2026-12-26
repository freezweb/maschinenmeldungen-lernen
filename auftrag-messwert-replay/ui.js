(function () {
  const el = id => document.getElementById(id);
  let state = OrderReplay.initial(), index = 0;
  function draw(message) {
    el('message').textContent = message;
    for (const id of ['A', 'B']) {
      const latest = state.latest[id];
      el(id.toLowerCase()).textContent = latest ? latest.value + ' (Quellzeit ' + latest.source + ' ms)' : '–';
    }
    el('history').textContent = state.history.length ? state.history.map(e =>
      e.id + ': Quelle ' + e.source + ' ms, Eingang ' + e.received + ' ms → ' +
      (e.run ? 'Auftrag ' + e.run : 'Zuordnung offen')).join('\n') : 'Noch keine Meldung.';
    el('next').disabled = index >= OrderReplay.events.length;
  }
  el('next').addEventListener('click', () => {
    if (index >= OrderReplay.events.length) return;
    const event = OrderReplay.events[index++], result = OrderReplay.assign(state, event);
    draw(event.id + ': ' + (result.run ? 'Auftrag ' + result.run + ' zugeordnet.' : 'Zeitgrenze unklar, Zuordnung offen.'));
  });
  el('reset').addEventListener('click', () => { state = OrderReplay.initial(); index = 0; draw('Bereit.'); });
  draw('Bereit.');
})();
