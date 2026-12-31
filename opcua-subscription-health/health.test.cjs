"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { assess } = require("./health.cjs");
const base = { connected: true, generation: 2, now: 10000, maxAge: 3000 };

test("transport loss is separate from stream health", () => {
  assert.equal(assess({ ...base, connected: false }), "transport_offline");
});
test("old or missing heartbeat cannot verify the new subscription", () => {
  assert.equal(assess(base), "unverified");
  assert.equal(assess({ ...base, heartbeat: { generation: 1, at: 9900 } }), "unverified");
});
test("freshness boundary is explicit", () => {
  assert.equal(assess({ ...base, heartbeat: { generation: 2, at: 7000 } }), "observed_recently");
  assert.equal(assess({ ...base, heartbeat: { generation: 2, at: 6999 } }), "stale");
});
test("invalid times and thresholds are rejected", () => {
  assert.throws(() => assess({ ...base, heartbeat: { generation: 2, at: 10001 } }));
  assert.throws(() => assess({ ...base, maxAge: 0 }));
});
