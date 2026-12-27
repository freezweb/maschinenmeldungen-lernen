import test from "node:test";
import assert from "node:assert/strict";
import { audit, matches, validate } from "./audit.mjs";

test("ordinary wildcard levels and system topics", () => {
  assert.equal(matches("machine/+/status", "machine//status"), true);
  assert.equal(matches("machine/#", "machine"), true);
  assert.equal(matches("machine/+", "machine"), false);
  assert.equal(matches("#", "$SYS/status"), false);
  assert.equal(matches("$SYS/#", "$SYS/status"), true);
});
test("invalid inputs and shared subscriptions", () => {
  for (const f of ["", "a+", "a/#/b", "$share/group/a/#"]) {
    assert.throws(() => validate(f, true));
  }
  assert.throws(() => validate("a/+"));
  assert.throws(() => validate("a\0b"));
});
test("finite inventory only", () => {
  assert.deepEqual(audit(["machine/#", "machine/+/status", "$SYS/#"],
    ["machine/M1/status", "$SYS/ready"]),
    [{filter_indices: [0, 1], topic: "machine/M1/status"}]);
  assert.deepEqual(audit(["a/#", "a/+"], ["b"]), []);
});
