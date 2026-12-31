'use strict';
// Teaching model only: one subscription, small increasing numbers, no rollover.
class Server {
  constructor(capacity) {
    if (!Number.isSafeInteger(capacity) || capacity < 1) throw Error('capacity');
    this.capacity = capacity;
    this.next = 1;
    this.queue = new Map();
    this.current = null;
  }
  notify(value) {
    const message = { sequence: this.next++, value };
    this.current = value;
    this.queue.set(message.sequence, message);
    if (this.queue.size > this.capacity) this.queue.delete(this.queue.keys().next().value);
    return structuredClone(message);
  }
  republish(sequence) {
    return this.queue.has(sequence)
      ? { status: 'Good', message: structuredClone(this.queue.get(sequence)) }
      : { status: 'Bad_MessageNotAvailable' };
  }
  keepAlive() { return this.next; }
  readCurrent() { return this.current; }
}
class Client {
  constructor() { this.next = 1; this.received = new Map(); this.snapshot = null; this.advertisedNext = 1; }
  receive(message) {
    if (!message || !Number.isSafeInteger(message.sequence) || message.sequence < 1) throw Error('sequence');
    const old = this.received.get(message.sequence);
    if (this.received.has(message.sequence) && old !== message.value) throw Error('conflicting duplicate');
    this.advertisedNext = Math.max(this.advertisedNext, message.sequence + 1);
    this.received.set(message.sequence, message.value);
    while (this.received.has(this.next)) this.next++;
  }
  observeKeepAlive(nextSequence) {
    if (!Number.isSafeInteger(nextSequence) || nextSequence < 1) throw Error('sequence');
    this.advertisedNext = Math.max(this.advertisedNext, nextSequence);
  } // no notification and no history entry
  recover(server) {
    const start = this.next;
    for (let seq = start; seq < start + 1000; seq++) {
      const result = server.republish(seq);
      if (result.status === 'Bad_MessageNotAvailable') {
        if (this.next < this.advertisedNext) this.snapshot = server.readCurrent();
        return { stoppedAt: seq, nextExpected: this.next, current: this.snapshot };
      }
      this.receive(result.message);
    }
    throw Error('simulation bound');
  }
}
module.exports = { Server, Client };
if (require.main === module) {
  for (const capacity of [4, 1]) {
    const server = new Server(capacity), client = new Client();
    client.receive(server.notify('running'));
    server.notify('paused');
    server.notify('running');
    client.observeKeepAlive(server.keepAlive());
    console.log(JSON.stringify({ capacity, recovery: client.recover(server),
      history: [...client.received], note: 'Current value is not recovered history' }));
  }
}
