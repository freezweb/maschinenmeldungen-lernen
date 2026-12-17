const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { step } = require("./quellenquittung.cjs");
const { processRow, describe } = require("./austausch.cjs");

const row = { tenant: "DEMO-WERK", source: "DEMO-MASCHINE",
  event: "DEMO-EVENT-1", revision: 1, order: "DEMO-AUFTRAG",
  batch: "DEMO-CHARGE", quantity: 12, unit: "Stueck" };
function deliver(root, row, options) {
  const result = processRow(root, row, options);
  const { key, digest } = describe(row);
  return { ...result, key, digest };
}
function confirmed() {
  const { key, digest } = describe(row);
  return { status: "confirmed", key, digest };
}
function source() {
  let position = "1";
  return {
    peek: () => position === "1" ? { position, row } : null,
    ack: expected => {
      if (expected !== position || position !== "1") return false;
      position = "2";
      return true;
    }
  };
}
test("lost destination response leaves source untouched; replay confirms once", t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "anesda-source-test-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const src = source();
  assert.equal(step(src, r => deliver(root, r, { loseResponse: true })).status,
    "destination_not_confirmed");
  assert.equal(src.peek().position, "1");
  assert.equal(step(src, r => deliver(root, r)).status, "acknowledged");
  assert.equal(step(src, r => deliver(root, r)).status, "empty");
  assert.equal(fs.readdirSync(path.join(root, "target")).length, 1);
});
test("conflict and destination exception do not advance the source", () => {
  const src = source();
  assert.equal(step(src, () => ({ status: "conflict" })).status, "destination_not_confirmed");
  assert.equal(step(src, () => { throw Error("offline"); }).status, "destination_unknown");
  assert.equal(src.peek().position, "1");
});
test("a lost source acknowledgement is reported as unknown", () => {
  const src = source(), ack = src.ack;
  src.ack = p => { ack(p); throw Error("response lost"); };
  assert.equal(step(src, confirmed).status, "source_ack_unknown");
  assert.equal(src.peek(), null);
});
test("a stale source position requires reconciliation", () => {
  const src = source();
  src.ack = () => false;
  assert.equal(step(src, confirmed).status, "source_reconcile_required");
  assert.equal(src.peek().position, "1");
});
test("a receipt for another payload never acknowledges the source", () => {
  const src = source();
  assert.equal(step(src, () => ({ ...confirmed(), digest: "wrong" })).status, "destination_not_confirmed");
  assert.equal(src.peek().position, "1");
});
test("invalid source never calls the destination", () => {
  let called = false;
  assert.equal(step({ peek: () => ({ position: "", row }) }, () => { called = true; }).status, "invalid_source");
  assert.equal(called, false);
});
