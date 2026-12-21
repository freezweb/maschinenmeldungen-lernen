(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Schichtzeit = api;
})(globalThis, function () {
  'use strict';
  const format = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23'
  });
  function localString(ms) {
    const p = Object.fromEntries(format.formatToParts(new Date(ms)).map(x => [x.type, x.value]));
    return p.year + '-' + p.month + '-' + p.day + 'T' + p.hour + ':' + p.minute + ':' + p.second;
  }
  function resolve(local, offset = '') {
    if (typeof local !== 'string' || !/^20[2-9]\d-\d\d-\d\dT\d\d:\d\d:\d\d$/.test(local))
      return { status: 'invalid', candidates: [] };
    const naive = Date.parse(local + 'Z');
    if (!Number.isFinite(naive) || new Date(naive).toISOString().slice(0, 19) !== local)
      return { status: 'invalid', candidates: [] };
    const candidates = ['+01:00', '+02:00'].map(o => ({
      offset: o, utc: new Date(naive - (o === '+01:00' ? 1 : 2) * 3600000).toISOString()
    })).filter(c => localString(Date.parse(c.utc)) === local);
    if (!candidates.length) return { status: 'nonexistent', candidates };
    if (offset) {
      const chosen = candidates.find(c => c.offset === offset);
      return chosen ? { status: 'resolved', utc: chosen.utc, candidates }
        : { status: 'offset_mismatch', candidates };
    }
    return candidates.length === 1 ? { status: 'resolved', utc: candidates[0].utc, candidates }
      : { status: 'ambiguous', candidates };
  }
  function review(rows) {
    if (!Array.isArray(rows) || rows.length > 1000) throw new Error('Expected at most 1000 rows');
    return rows.map(row => {
      if (!row || typeof row !== 'object' || Array.isArray(row)) throw new Error('Invalid row');
      return { ...row, time_review: resolve(row.local_time, row.offset || '') };
    });
  }
  return { resolve, review };
});
