'use strict';
const clone = value => structuredClone(value);
const keyOf = id => JSON.stringify([id.machine, id.epoch, id.sequence]);
const same = (a, b) => !!a && !!b && keyOf(a) === keyOf(b);
const validId = id => !!id && typeof id.machine === 'string' && id.machine.length > 0 &&
  typeof id.epoch === 'string' && id.epoch.length > 0 &&
  Number.isSafeInteger(id.sequence) && id.sequence > 0;
const fields = ['order', 'batch', 'quantity'];

// Teaching model. A real producer must publish a coherent immutable snapshot
// before making its ID visible, and retain it until acknowledged.
class Producer {
  constructor(machine, epoch) {
    this.machine = machine; this.epoch = epoch; this.sequence = 0; this.pending = null;
  }
  publish(values) {
    if (this.pending) throw new Error('unacknowledged result');
    const id = { machine: this.machine, epoch: this.epoch, sequence: ++this.sequence };
    if (!validId(id)) throw new Error('invalid identity');
    this.pending = { id, fields: Object.fromEntries(fields.map(name =>
      [name, { id: clone(id), value: values[name], status: 'Good' }])) };
    return clone(id);
  }
  readReady() { return this.pending ? clone(this.pending.id) : null; }
  readSnapshot(id) { return this.pending && same(this.pending.id, id) ? clone(this.pending) : null; }
  acknowledge(id) {
    if (!this.pending || !same(this.pending.id, id)) return false;
    this.pending = null; return true;
  }
}

class Consumer {
  constructor() { this.committed = new Map(); }
  accept(snapshot) {
    if (!snapshot || !validId(snapshot.id)) return 'invalid';
    const values = {};
    for (const name of fields) {
      const field = snapshot.fields?.[name];
      if (!field || field.status !== 'Good' || !same(field.id, snapshot.id)) return 'incomplete';
      values[name] = field.value;
    }
    if (typeof values.order !== 'string' || !values.order ||
        typeof values.batch !== 'string' || !values.batch ||
        !Number.isSafeInteger(values.quantity) || values.quantity < 0) return 'invalid';
    const key = keyOf(snapshot.id), payload = JSON.stringify(values);
    if (this.committed.has(key)) return this.committed.get(key) === payload ? 'duplicate' : 'conflict';
    // In production, persist the record and unique key in one transaction
    // before acknowledging. This in-memory map is only an offline model.
    this.committed.set(key, payload);
    return 'committed';
  }
}
module.exports = { Producer, Consumer };
if (require.main === module) {
  const producer = new Producer('press-1', 'boot-A'), consumer = new Consumer();
  const id = producer.publish({ order: 'A-17', batch: 'B-4', quantity: 12 });
  const snapshot = producer.readSnapshot(id);
  const mixed = clone(snapshot);
  mixed.fields.batch.id.sequence--;
  console.log('Mixed result:', consumer.accept(mixed));
  console.log('Complete result:', consumer.accept(snapshot));
  console.log('Lost acknowledgement, repeated result:', consumer.accept(snapshot));
  console.log('Acknowledged:', producer.acknowledge(id));
}
