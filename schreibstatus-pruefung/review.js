(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.WriteReview = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const statuses = new Set(['accepted', 'rejected', 'unknown']);
  function review(points, replies) {
    if (!Array.isArray(points) || !Array.isArray(replies) ||
        points.length < 1 || points.length > 100 || replies.length > 200 ||
        points.some(p => typeof p !== 'string' || !/^[A-Z][A-Z0-9_]{0,39}$/.test(p)) ||
        new Set(points).size !== points.length ||
        replies.some(r => !r || typeof r !== 'object' || Array.isArray(r) ||
          typeof r.point !== 'string' || !/^[A-Z][A-Z0-9_]{0,39}$/.test(r.point) ||
          !statuses.has(r.status))) throw new Error('INVALID_INPUT');
    const groups = new Map(points.map(p => [p, []]));
    const unexpected = [];
    for (const r of replies) {
      if (!groups.has(r.point)) unexpected.push(r.point);
      else groups.get(r.point).push(r.status);
    }
    const rows = points.map(point => {
      const values = groups.get(point);
      const reason = values.length === 0 ? 'missing' : values.length > 1 ? 'duplicate' : values[0];
      return {point, reason};
    });
    const complete = unexpected.length === 0 && rows.every(r => r.reason === 'accepted');
    return {state: complete ? 'reported_complete' : 'review_required',
      rows, unexpected, automaticRetry: false, physicalStateVerified: false};
  }
  return {review};
});
