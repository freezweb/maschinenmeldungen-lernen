const { test } = require("node:test");
const assert = require("node:assert/strict");
const { browsePages } = require("./browse-pages.cjs");
const good = { isGood: () => true };
const bad = { isGood: () => false };
const page = (references, cp, statusCode = good) => ({
  references, continuationPoint: cp ? Buffer.from(cp) : null, statusCode
});

test("collects every page even when the opaque token is reused", async () => {
  const calls = [];
  const session = {
    browse: async id => { calls.push(id); return page(["A"], "x"); },
    browseNext: async (cp, release) => {
      calls.push([cp.toString(), release]);
      return calls.length === 2 ? page(["B"], "x") : page(["C"], null);
    }
  };
  assert.deepEqual(await browsePages(session, "ns=2;s=Demo"), ["A", "B", "C"]);
  assert.deepEqual(calls, ["ns=2;s=Demo", ["x", false], ["x", false]]);
});
test("single page does not call browseNext", async () => {
  assert.deepEqual(await browsePages({ browse: async () => page(["A"]) }, "demo"), ["A"]);
});
test("releases the outstanding point on a local limit", async () => {
  const calls = [];
  const session = { browse: async () => page(["A"], "x"),
    browseNext: async (cp, release) => { calls.push([cp.toString(), release]); } };
  await assert.rejects(browsePages(session, "demo", 1), /BROWSE_PAGE_LIMIT/);
  assert.deepEqual(calls, [["x", true]]);
});
test("attempts release if browseNext fails", async () => {
  const calls = [];
  const session = { browse: async () => page(["A"], "x"),
    browseNext: async (cp, release) => {
      calls.push([cp.toString(), release]);
      if (!release) throw Error("transport");
    } };
  await assert.rejects(browsePages(session, "demo"), /transport/);
  assert.deepEqual(calls, [["x", false], ["x", true]]);
});
test("rejects a bad status instead of returning partial data", async () => {
  const calls = [];
  const session = { browse: async () => page(["A"], "x"),
    browseNext: async (cp, release) => {
      calls.push([cp.toString(), release]);
      return page([], "y", bad);
    } };
  await assert.rejects(browsePages(session, "demo"), /BROWSE_STATUS_NOT_GOOD/);
  assert.deepEqual(calls, [["x", false], ["y", true]]);
});
