"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const {parseCsv, review} = require("./pruefung.cjs");
const header = "event_id;order_id;batch;quantity;note\n";

test("quoted fields retain separators, quotes and line breaks", () => {
  assert.deepEqual(parseCsv('a;"b;""c""\r\nd"\r\ne;f\r\n'), [["a",'b;"c"\r\nd'],["e","f"]]);
});
test("BOM and line endings", () => {
  for (const end of ["\n","\r\n","\r"]) assert.equal(review("\uFEFF"+header.trimEnd()+end+"E;O;B;2;ok"+end).accepted[0].quantity,2);
});
test("repeated event is counted once", () => {
  const r = review(header+"E;O;B;2;ok\nE;O;B;2;ok\n");
  assert.equal(r.accepted.length,1); assert.equal(r.duplicates.length,1);
});
test("all conflicting versions are withheld", () => {
  const r = review(header+"E;O;B;2;ok\nF;O;B;3;ok\nE;O;B;4;ok\n");
  assert.deepEqual(r.accepted.map(x=>x.event_id),["F"]);
  assert.deepEqual(r.conflicts,[{event_id:"E",records:[2,4]}]);
});
test("changed note is a conflict too", () => {
  assert.equal(review(header+"E;O;B;2;a\nE;O;B;2;b").conflicts.length,1);
});
test("multiline records deduplicate without splitting", () => {
  const r=review(header+'E;O;B;2;"a\nb"\nE;O;B;2;"a\nb"');
  assert.equal(r.accepted[0].note,"a\nb"); assert.equal(r.duplicates.length,1);
});
test("malformed CSV and fields are rejected", () => {
  for (const s of ['E;O;B;2;"open','E;O;B;2;"x"y','E;O;B;2;a"b',
    "E;O;B;-1;x","E;O;B;2.5;x","E;O;B;9007199254740992;x",";O;B;2;x",
    "E;O;B;2","E;O;B;2;x;extra","\n"]) assert.throws(()=>review(header+s));
  assert.throws(()=>review("wrong;header"));
});
test("input limits", () => {
  assert.throws(()=>parseCsv("x".repeat(131073)));
  assert.throws(()=>parseCsv("x\n".repeat(502)));
});
test("zero and final record without newline", () => {
  assert.equal(review(header+"E;O;B;0;").accepted[0].quantity,0);
});
