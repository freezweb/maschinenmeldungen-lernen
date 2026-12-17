const test=require("node:test");
const assert=require("node:assert/strict");
const {analyze}=require("./core.js");
const example=require("./example.json");
const clone=()=>JSON.parse(JSON.stringify(example));
test("overlap counted once, duplicates ignored",()=>{
 const r=analyze(clone());
 assert.equal(r.downtimeMs,25*60000);
 assert.equal(r.plannedOnly,10*60000);
 assert.equal(r.unplannedOnly,10*60000);
 assert.equal(r.overlap,5*60000);
 assert.equal(r.unrecorded,35*60000);
 assert.equal(r.duplicates,1);
});
test("conflicting duplicate rejected",()=>{
 const x=clone();x.events[2].end="2026-12-17T06:35:00Z";assert.throws(()=>analyze(x),/Widersprüchliche/);
});
test("clip to window and ignore outside",()=>{
 const x=clone();x.events=[{id:"A",machine:x.machine,kind:"planned",start:"2026-12-17T05:50:00Z",end:"2026-12-17T06:10:00Z"},{id:"B",machine:x.machine,kind:"unplanned",start:"2026-12-17T07:00:00Z",end:"2026-12-17T08:00:00Z"}];
 const r=analyze(x);assert.equal(r.downtimeMs,600000);assert.equal(r.outside,1);
});
test("overlapping same category is a union",()=>{
 const x=clone();x.events.pop();x.events[1].kind="planned";const r=analyze(x);assert.equal(r.plannedOnly,25*60000);assert.equal(r.overlap,0);
});
test("empty events are unrecorded",()=>{
 const x=clone();x.events=[];const r=analyze(x);assert.equal(r.unrecorded,r.windowMs);assert.equal(r.downtimeMs,0);
});
test("invalid dates, order, machine and kind rejected",()=>{
 for(const patch of [{start:"2026-02-30T06:00:00Z"},{end:"2026-12-17T06:05:00Z"},{machine:"M-02"},{kind:"unknown"},{start:"2026-12-17T06:05:00+01:00"}]){
  const x=clone();Object.assign(x.events[0],patch);assert.throws(()=>analyze(x));
 }
});
test("adjacent intervals do not overlap",()=>{
 const x=clone();x.events.pop();x.events[1].start=x.events[0].end;const r=analyze(x);assert.equal(r.overlap,0);
});
