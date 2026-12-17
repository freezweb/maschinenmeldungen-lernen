"use strict";
const test=require("node:test"), assert=require("node:assert/strict"), fs=require("node:fs");
const {validateBatch}=require("./validator.cjs");
const flow=JSON.parse(fs.readFileSync(__dirname+"/flow.json")), sample=JSON.parse(fs.readFileSync(__dirname+"/sample.json"));
const run=new Function("msg",flow.find(n=>n.type==="function").func);
test("flow matches reference and separates conflicts",()=>{
 const ref=validateBatch(sample), out=run({payload:sample});
 assert.equal(ref.accepted.length,1); assert.equal(ref.review.length,4);
 assert.deepEqual(out[0].map(x=>x.payload),ref.accepted);
 assert.deepEqual(out[1].map(x=>x.payload),ref.review);
});
test("invalid identity and invalid date",()=>{
 const r=validateBatch([{}, {...sample[0],time:"2026-02-31T10:00:00.000Z"}]);
 assert.equal(r.accepted.length,0); assert.equal(r.review.length,2);
});
test("conflict quarantines the first record regardless of order",()=>{
 const r=validateBatch([sample[2],sample[3]]);
 assert.equal(r.accepted.length,0); assert.equal(r.review.length,2);
 assert.equal(validateBatch([sample[3],sample[2]]).accepted.length,0);
});
test("invalid member blocks its identity; other machines remain separate",()=>{
 const r=validateBatch([sample[0],{...sample[0],quantity:0},{...sample[0],machine:"M2"}]);
 assert.equal(r.accepted.length,1);assert.equal(r.review.length,2);
});
test("bounded input",()=>{
 assert.equal(validateBatch(null).accepted.length,0);
 assert.equal(validateBatch(Array(101).fill(sample[0])).review.length,1);
});
test("flow has only local built-in nodes and valid wires",()=>{
 const ids=new Set(flow.map(n=>n.id));assert.equal(ids.size,flow.length);
 for(const n of flow){assert.ok(["tab","inject","function","debug"].includes(n.type));
  for(const port of n.wires||[])for(const id of port)assert.ok(ids.has(id));}
});
