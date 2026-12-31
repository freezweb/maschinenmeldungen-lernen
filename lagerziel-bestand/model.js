(function(root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Lagerziel = factory();
})(globalThis, function() {
  function evaluate(input) {
    if (!input || input.targetReadable !== true) return {state: 'unavailable'};
    const values = [input.targetActual, input.targetReserved, input.targetMinimum, input.sourceAvailable];
    if (!values.every(n => Number.isSafeInteger(n) && n >= 0)) return {state: 'invalid'};
    const free = Math.max(0, input.targetActual - input.targetReserved);
    const shortage = Math.max(0, input.targetMinimum - free);
    return {state: 'estimate', free, shortage, candidate: Math.min(shortage, input.sourceAvailable),
      uncovered: Math.max(0, shortage - input.sourceAvailable)};
  }
  function isCurrent(requestId, currentId) {
    return Number.isSafeInteger(requestId) && requestId === currentId;
  }
  return {evaluate, isCurrent};
});
