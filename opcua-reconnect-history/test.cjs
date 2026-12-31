'use strict';
const assert = require('node:assert/strict');
const { Server, Client } = require('./recovery.cjs');
let tests = 0;
function test(name, fn) { fn(); tests++; }
test('recover retained messages', () => {
  const s = new Server(4), c = new Client();
  c.receive(s.notify('A')); s.notify('B'); s.notify('C');
  assert.equal(c.recover(s).stoppedAt, 4);
  assert.deepEqual([...c.received.values()], ['A','B','C']);
});
test('expired history stays missing', () => {
  const s = new Server(1), c = new Client();
  c.receive(s.notify('A')); s.notify('B'); s.notify('C');
  c.observeKeepAlive(s.keepAlive());
  assert.equal(c.recover(s).stoppedAt, 2);
  assert.equal(c.snapshot, 'C'); assert.equal(c.received.has(2), false);
});
test('keepalive does not consume sequence', () => {
  const s = new Server(4), c = new Client(); s.notify('A');
  assert.equal(s.keepAlive(), 2); c.observeKeepAlive(s.keepAlive()); assert.equal(c.next, 1);
  assert.equal(c.received.size, 0);
});
test('out of order and duplicate', () => {
  const s = new Server(4), c = new Client(), a = s.notify('A'), b = s.notify('B');
  c.receive(b); assert.equal(c.next, 1);
  c.receive(a); c.receive(a); assert.equal(c.next, 3); assert.equal(c.received.size, 2);
  assert.throws(() => c.receive({ sequence: 1, value: 'different' }));
});
test('invalid capacity and sequence', () => {
  assert.throws(() => new Server(0)); assert.throws(() => new Client().receive({ sequence: 0 }));
});
console.log(tests + ' assertions groups passed');
