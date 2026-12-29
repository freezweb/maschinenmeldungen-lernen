(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.RestartLab = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  // The model's durable state survives the simulated process restart.
  function run(mode, crash, quantity, conflict) {
    if (!['split', 'atomic'].includes(mode) ||
        !['none', 'before', 'after-booking', 'after-commit'].includes(crash) ||
        !Number.isInteger(quantity) || quantity < 1 || quantity > 1000)
      throw new RangeError('Invalid scenario');
    let booked = 0, entries = 0, conflicts = 0;
    const journal = new Map(), trace = [];
    function deliver(value, fault) {
      const key = 'ORDER-17/MOVE-1';
      if (journal.has(key)) {
        if (journal.get(key) !== value) {
          conflicts++; trace.push('conflict'); return;
        }
        trace.push('duplicate'); return;
      }
      if (fault === 'before') { trace.push('restart-before'); return; }
      if (mode === 'split') {
        booked += value; entries++; trace.push('booking');
        if (fault === 'after-booking') { trace.push('restart-gap'); return; }
        journal.set(key, value);
      } else {
        // A crash before the transaction commits leaves neither change durable.
        if (fault === 'after-booking') { trace.push('rollback'); return; }
        booked += value; entries++; journal.set(key, value); trace.push('commit');
      }
      if (fault === 'after-commit') trace.push('ack-lost');
      else trace.push('ack');
    }
    deliver(quantity, crash);
    // The sender retries the same movement after an uncertain or lost reply.
    deliver(quantity, 'none');
    if (conflict) deliver(quantity + 1, 'none');
    return {booked, entries, conflicts, journalEntries: journal.size, trace};
  }
  return {run};
});
