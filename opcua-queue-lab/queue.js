(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.QueueLab = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  // Teaching model for a bounded queue of data changes, not an OPC UA stack.
  function simulate(capacity, perCycle, discardOldest, cycles = 3) {
    for (const [value, max] of [[capacity, 16], [perCycle, 12], [cycles, 10]]) {
      if (!Number.isInteger(value) || value < 1 || value > max) throw new RangeError('Ungültige Eingabe');
    }
    if (typeof discardOldest !== 'boolean') throw new TypeError('Ungültiger Modus');
    let sequence = 0;
    const delivered = [], lost = [], snapshots = [];
    for (let cycle = 1; cycle <= cycles; cycle++) {
      const queue = [];
      for (let i = 0; i < perCycle; i++) {
        const event = { sequence: ++sequence, cycle };
        if (queue.length < capacity) queue.push(event);
        else if (capacity === 1 || discardOldest) {
          lost.push(queue.shift());
          queue.push(event);
        } else {
          lost.push(queue[queue.length - 1]);
          queue[queue.length - 1] = event;
        }
      }
      snapshots.push({ cycle, queued: queue.map(e => e.sequence) });
      delivered.push(...queue);
    }
    return { generated: sequence, delivered, lost, snapshots };
  }
  return { simulate };
});
