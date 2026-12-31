const test = require("node:test");
const assert = require("node:assert/strict");
const guide = require("./routes.js");
test("each problem has distinct, safe example links and a voluntary inquiry", () => {
  assert.equal(guide.ids.length, 4);
  for (const id of guide.ids) {
    const r = guide.get(id);
    assert.ok(r.title && r.explanation);
    assert.equal(r.links.length, 2);
    for (const link of r.links) {
      const url = new URL(link.url);
      assert.equal(url.protocol, "https:");
      assert.equal(url.hostname, "freezweb.github.io");
      assert.ok(url.pathname.startsWith("/maschinenmeldungen-lernen/"));
    }
    assert.equal(new URL(r.inquiry).hostname, "anesda-nord.de");
  }
});
test("unknown and inherited keys are rejected", () => {
  assert.equal(guide.get("missing"), null);
  assert.equal(guide.get("__proto__"), null);
});
