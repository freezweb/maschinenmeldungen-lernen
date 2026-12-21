const test = require("node:test");
const assert = require("node:assert/strict");
const {split, stock} = require("../batch-guide-pruefung.js");
test("split preserves batch quantities", () => {
  const r = split({transferred:5,consumed:4},{transferred:5,consumed:0});
  assert.equal(r.review,false); assert.deepEqual(r.rows.map(x=>x.remaining),[1,5]);
});
test("negative remainder requires review", () => {
  assert.equal(split({transferred:2,consumed:3},{transferred:0,consumed:0}).review,true);
});
test("invalid quantities rejected", () => {
  for (const n of [-1,1.5,NaN,Infinity,1000001]) assert.throws(()=>stock(n,0,true,false));
});
test("missing tracked allocation stays open", () => assert.equal(stock(10,0,true,false),"Zuordnung prüfen"));
test("empty tracked row unchanged", () => assert.equal(stock(0,0,true,false),"Unverändert"));
test("untracked or referenced rows are candidates only", () => {
  assert.equal(stock(0,5,false,false),"Korrekturkandidat");
  assert.equal(stock(8,0,true,true),"Korrekturkandidat");
});
