const test = require('node:test');
const assert = require('node:assert/strict');
const { check } = require('./pruefung.cjs');
const orders = [{order:'DEMO-A',revision:1},{order:'DEMO-A',revision:2}];
const receipt = (id, revision, stage) => ({id,order:'DEMO-A',revision,stage});
test('Empfang und Anwendung bleiben getrennt', () => {
  assert.deepEqual(check(orders,[receipt('R1',2,'received'),receipt('R2',2,'validated'),receipt('R3',2,'applied')]).map(r=>r.result),['received','validated','applied']);
});
test('Wiederholung und Konflikt verändern den Stand nicht', () => {
  assert.deepEqual(check(orders,[receipt('R1',2,'received'),receipt('R1',2,'received'),receipt('R1',2,'applied'),receipt('R2',2,'validated')]).map(r=>r.result),['received','duplicate','conflict','validated']);
});
test('Veraltete und unbekannte Stände bleiben offen', () => {
  assert.deepEqual(check(orders,[receipt('R1',1,'received'),receipt('R2',3,'received')]).map(r=>r.result),['stale_revision','unknown_order_revision']);
});
test('Anwendung ohne vorherige Prüfung wird zurückgestellt', () => {
  assert.equal(check(orders,[receipt('R1',2,'applied')])[0].result,'out_of_sequence');
});
test('Doppelt definierte Auftragsstände werden abgewiesen', () => {
  assert.throws(()=>check([orders[0],orders[0]],[]));
});
