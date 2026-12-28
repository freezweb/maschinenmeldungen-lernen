(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Maschinenzeit = factory();
})(globalThis, function () {
  'use strict';
  const identifier = /^DEMO-[A-Z0-9_-]{1,32}$/;
  function pruefen(events) {
    if (!Array.isArray(events) || events.length < 2 || events.length > 50)
      throw Error('Bitte 2 bis 50 erfundene Ereignisse angeben.');
    const ids = new Set();
    const intervals = events.map((e, i) => {
      if (!e || typeof e.id !== 'string' || typeof e.machine !== 'string' ||
          !identifier.test(e.id) || !identifier.test(e.machine) || ids.has(e.id) ||
          !Number.isSafeInteger(e.localMs) ||
          !((e.offsetMinMs === null && e.offsetMaxMs === null) ||
            (Number.isSafeInteger(e.offsetMinMs) && Number.isSafeInteger(e.offsetMaxMs) && e.offsetMinMs <= e.offsetMaxMs)))
        throw Error('Ungültiges Ereignis an Position ' + (i + 1));
      ids.add(e.id);
      if (e.offsetMinMs === null) return {id:e.id, machine:e.machine, reference:null};
      const earliest = e.localMs - e.offsetMaxMs;
      const latest = e.localMs - e.offsetMinMs;
      if (!Number.isSafeInteger(earliest) || !Number.isSafeInteger(latest))
        throw Error('Zahlenbereich überschritten an Position ' + (i + 1));
      return {id:e.id, machine:e.machine, reference:{earliest, latest}};
    });
    const comparisons = [];
    for (let i = 0; i < intervals.length; i++) for (let j = i + 1; j < intervals.length; j++) {
      const a = intervals[i], b = intervals[j];
      const status = !a.reference || !b.reference ? 'OFFSET_UNBEKANNT' :
        a.reference.latest < b.reference.earliest ? 'A_VOR_B' :
        b.reference.latest < a.reference.earliest ? 'B_VOR_A' : 'REIHENFOLGE_OFFEN';
      comparisons.push({a:a.id, b:b.id, status});
    }
    return {intervals, comparisons};
  }
  return {pruefen};
});
