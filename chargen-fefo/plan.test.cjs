"use strict";
const test = require("node:test"), assert = require("node:assert/strict");
const fs = require("node:fs"), vm = require("node:vm"), path = require("node:path");
const {plan} = require("./plan.js"), demo = require("./demo.json");
const copy = () => structuredClone(demo);
test("earliest usable released free quantities first", () => {
  const result = plan(demo);
  assert.deepEqual(result.allocations.map(x => [x.id,x.takeG]), [["DEMO-B",3000],["DEMO-A",4000]]);
  assert.equal(result.remainingG,0);
  assert.deepEqual(result.excluded.map(x => x.id),["DEMO-C","DEMO-D"]);
});
test("partial coverage stays explicit", () => {const d=copy(); d.requiredG=8000; assert.equal(plan(d).remainingG,1000);});
test("same-day usability is inclusive", () => {const d=copy(); d.lots[1].usableThrough=d.planDate; assert.equal(plan(d).allocations[0].id,"DEMO-B");});
test("future receipts and other materials excluded", () => {
  const d=copy(); d.lots[0].received="2026-12-20"; d.lots[1].material="DEMO-M2";
  assert.equal(plan(d).remainingG,7000);
});
test("equal expiry sorts by receipt then identifier", () => {
  const d=copy(); d.lots[0].usableThrough=d.lots[1].usableThrough;
  assert.equal(plan(d).allocations[0].id,"DEMO-A"); d.lots[0].received=d.lots[1].received;
  assert.equal(plan(d).allocations[0].id,"DEMO-A");
});
test("duplicate IDs rejected", () => {const d=copy(); d.lots[1].id=d.lots[0].id; assert.throws(()=>plan(d));});
test("invalid dates rejected", () => {const d=copy(); d.planDate="2026-02-30"; assert.throws(()=>plan(d));});
test("over-reservation rejected", () => {const d=copy(); d.lots[0].reservedG=5001; assert.throws(()=>plan(d));});
test("fractional or negative grams rejected", () => {
  for(const n of [-1,0.5,Number.MAX_SAFE_INTEGER+1]) {const d=copy(); d.requiredG=n; assert.throws(()=>plan(d));}
});
test("input not mutated", () => {const d=copy(), before=JSON.stringify(d); plan(d); assert.equal(JSON.stringify(d),before);});
test("browser default matches CLI fixture and renders result", () => {
  const elements=Object.fromEntries(["input","result","run","reset"].map(id=>[id,{value:"",textContent:"",addEventListener(){}}]));
  const context=vm.createContext({document:{getElementById:id=>elements[id]}});
  for(const f of ["plan.js","ui.js"]) vm.runInContext(fs.readFileSync(path.join(__dirname,f),"utf8"),context);
  assert.deepEqual(JSON.parse(elements.input.value),demo);
  assert.deepEqual(JSON.parse(elements.result.textContent),plan(demo));
});
