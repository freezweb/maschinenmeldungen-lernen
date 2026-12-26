(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.OrderReplay = api;
})(globalThis, function () {
  const runs = [
    { id: 'A', start: 0, end: 5000 },
    { id: 'B', start: 5000, end: Infinity }
  ];
  const events = [
    { id: 's1', run: 'A', source: 4500, received: 4600, uncertainty: 0, value: 10 },
    { id: 's2', run: 'B', source: 5100, received: 5200, uncertainty: 0, value: 20 },
    { id: 's3', run: 'A', source: 4900, received: 5600, uncertainty: 0, value: 12 },
    { id: 's4', run: null, source: 5000, received: 5650, uncertainty: 100, value: 99 },
    { id: 's5', run: 'B', source: 5300, received: 5700, uncertainty: 0, value: 22 }
  ];
  function initial() { return { seen: Object.create(null), latest: {}, history: [] }; }
  function assign(state, event) {
    const { id, run, source, received, uncertainty, value } = event;
    if (typeof id !== 'string' || !id || ![source, received, uncertainty].every(Number.isSafeInteger) ||
        source < 0 || received < source || uncertainty < 0 || !Number.isFinite(value) ||
        !(run === null || typeof run === 'string')) throw Error('Ungültiges Ereignis');
    const signature = JSON.stringify([run, source, received, uncertainty, value]);
    if (Object.hasOwn(state.seen, id)) {
      if (state.seen[id] !== signature) throw Error('Widersprüchliche Ereigniskennung');
      return { status: 'duplicate', run: null };
    }
    state.seen[id] = signature;
    const candidates = runs.filter(r => source - uncertainty >= r.start && source + uncertainty < r.end);
    const selected = candidates.length === 1 ? candidates[0] : null;
    let result;
    if (!selected || (run !== null && run !== selected.id)) {
      result = { status: 'unassigned', run: null };
    } else {
      const previous = state.latest[selected.id];
      if (previous && source <= previous.source) result = { status: 'historical', run: selected.id };
      else {
        state.latest[selected.id] = { source, value, id };
        result = { status: 'assigned', run: selected.id };
      }
    }
    state.history.push({ ...event, ...result });
    return result;
  }
  return { initial, assign, events };
});
