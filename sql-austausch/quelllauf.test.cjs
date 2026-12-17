"use strict";
const {test}=require("node:test");
const assert=require("node:assert/strict");
const {step}=require("./quelllauf.cjs");
const {describe}=require("./austausch.cjs");
const scope={tenant:"DEMO-WERK",source:"DEMO-MASCHINE"};
const row={...scope,event:"DEMO-EVENT-1",revision:1,order:"DEMO-AUFTRAG",
  batch:"DEMO-CHARGE",quantity:12,unit:"Stueck"};
function fixture(){
  const records=[{sequence:1,row:{...row}},{sequence:2,row:{...row,revision:2,quantity:13}}];
  const stored=new Map();
  let cursor=0;
  const source={
    cursor:async()=>cursor,
    next:async c=>records.find(r=>r.sequence===c+1)??null,
    acknowledge:async (expected,sequence,receipt)=>{
      if(cursor!==expected || sequence!==expected+1) return false;
      const current=records.find(r=>r.sequence===sequence);
      if(!current) return false;
      const d=describe(current.row);
      if(d.key!==receipt.key || d.digest!==receipt.digest) return false;
      cursor=sequence; return true;
    }
  };
  const target=async r=>{
    const d=describe(r), previous=stored.get(d.key);
    if(previous && previous!==d.digest) return {status:"conflict"};
    stored.set(d.key,d.digest);
    return {status:"confirmed",key:d.key,digest:d.digest};
  };
  return {source,target,records,stored,position:()=>cursor};
}
test("contiguous revisions advance only after matching target receipt",async()=>{
  const f=fixture();
  assert.equal((await step(f.source,f.target,scope)).status,"acknowledged");
  assert.equal((await step(f.source,f.target,scope)).status,"acknowledged");
  assert.equal((await step(f.source,f.target,scope)).status,"idle");
  assert.equal(f.position(),2); assert.equal(f.stored.size,2);
});
test("lost target response leaves cursor unchanged; idempotent retry uses same key",async()=>{
  const f=fixture();
  const lost=async r=>{await f.target(r);throw Error("lost");};
  assert.equal((await step(f.source,lost,scope)).status,"target_outcome_unknown");
  assert.equal(f.position(),0); assert.equal(f.stored.size,1);
  assert.equal((await step(f.source,f.target,scope)).status,"acknowledged");
  assert.equal(f.stored.size,1);
});
test("conflicting target receipt cannot acknowledge",async()=>{
  const f=fixture();
  assert.equal((await step(f.source,async()=>({status:"confirmed",key:"wrong"}),scope)).status,"target_not_confirmed");
  assert.equal(f.position(),0);
});
test("changed source record is not acknowledged under the old receipt",async()=>{
  const f=fixture();
  const target=async r=>{const receipt=await f.target(r);f.records[0].row.quantity=99;return receipt;};
  assert.equal((await step(f.source,target,scope)).status,"source_reconcile_required");
  assert.equal(f.position(),0);
});
test("lost source acknowledgement is uncertain, not blindly retried",async()=>{
  const f=fixture(), ack=f.source.acknowledge;
  f.source.acknowledge=async(...args)=>{await ack(...args);throw Error("lost");};
  assert.equal((await step(f.source,f.target,scope)).status,"source_reconcile_required");
  assert.equal(f.position(),1); assert.equal(f.stored.size,1);
});
test("gap and wrong scope never reach target",async()=>{
  const f=fixture(); f.source.next=async()=>({sequence:2,row});
  assert.equal((await step(f.source,f.target,scope)).status,"sequence_gap");
  f.source.next=async()=>({sequence:1,row:{...row,source:"DEMO-OTHER"}});
  assert.equal((await step(f.source,f.target,scope)).status,"scope_mismatch");
  assert.equal(f.stored.size,0); assert.equal(f.position(),0);
});
test("concurrent consumers cannot advance past the same source position twice",async()=>{
  const f=fixture();
  const outcomes=await Promise.all([step(f.source,f.target,scope),step(f.source,f.target,scope)]);
  assert.deepEqual(outcomes.map(x=>x.status).sort(),["acknowledged","source_reconcile_required"]);
  assert.equal(f.position(),1); assert.equal(f.stored.size,1);
});
