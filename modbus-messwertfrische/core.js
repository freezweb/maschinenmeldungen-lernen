(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Freshness = api;
})(globalThis, function () {
  function apply(state, event) {
    const { point, at, quality, value } = event;
    if (!['A', 'B'].includes(point) || !Number.isSafeInteger(at) || at < 0 ||
        !['good', 'timeout'].includes(quality) ||
        (quality === 'good' && !Number.isFinite(value))) throw Error('Ungültiges Ereignis');
    const previous = state.points[point] || {};
    if (at < (previous.observed ?? -1)) throw Error('Verspätetes Ereignis');
    const next = quality === 'good'
      ? { value, lastGood: at, observed: at, quality }
      : { ...previous, observed: at, quality };
    state.points[point] = next;
    if (quality === 'good') state.sharedTime = Math.max(state.sharedTime ?? -1, at);
    return state;
  }
  function usable(point, now, maxAge) {
    return !!point && point.quality === 'good' && Number.isSafeInteger(point.lastGood) &&
      Number.isSafeInteger(now) && Number.isSafeInteger(maxAge) && maxAge >= 0 &&
      now >= point.lastGood && now - point.lastGood <= maxAge;
  }
  function example() {
    const s = { points: {}, sharedTime: null };
    apply(s, { point:'A', at:1000, quality:'good', value:10 });
    apply(s, { point:'B', at:1000, quality:'good', value:17 });
    apply(s, { point:'A', at:3000, quality:'good', value:42 });
    return s;
  }
  return { apply, usable, example };
});
