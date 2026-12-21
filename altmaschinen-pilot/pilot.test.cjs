const test = require("node:test");
const assert = require("node:assert/strict");
const {evaluate,inquiry} = require("./pilot.js");
const ready = {flow:"from",source:"export",permission:"yes",identity:"yes",timing:"yes",target:"yes"};
test("documented and authorized data path can be planned", () => {
  assert.equal(evaluate(ready).ready,true);
  assert.equal(evaluate({...ready,source:"interface"}).ready,true);
});
test("each missing prerequisite remains open", () => {
  for (const key of ["permission","identity","timing","target"]) {
    const r=evaluate({...ready,[key]:"unknown"});
    assert.equal(r.ready,false); assert.equal(r.checks.length,1);
  }
});
test("no source and no permission cannot pass", () => {
  const r=evaluate({...ready,source:"none",permission:"no"});
  assert.equal(r.ready,false); assert.equal(r.checks.length,2);
});
test("unknown source requires inventory", () => {
  assert.match(evaluate({...ready,source:"unknown"}).checks[0],/inventarisieren/);
});
test("acceptance differs by data flow", () => {
  assert.notEqual(evaluate(ready).acceptance,evaluate({...ready,flow:"batch"}).acceptance);
  assert.match(evaluate({...ready,flow:"to"}).acceptance,/Quittung/i);
});
test("invalid inputs rejected", () => {
  assert.throws(()=>evaluate({...ready,permission:"maybe"}));
  assert.throws(()=>inquiry("invalid"));
});
test("inquiry sends only category and fixed attribution", () => {
  const u=new URL(inquiry("batch"));
  assert.equal(u.searchParams.get("beispiel"),"charge");
  assert.deepEqual([...u.searchParams.keys()].sort(),["beispiel","thema","utm_campaign","utm_medium","utm_source"].sort());
});
