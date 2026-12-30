'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const html=fs.readFileSync(path.join(__dirname,'en.html'),'utf8');
const block=id=>{const m=html.match(new RegExp('<script id="'+id+'">([\\s\\S]*?)</script>'));assert.ok(m,id);return m[1]};
const ctx=vm.createContext({});
vm.runInContext(block('model')+'\n'+block('english-adapter')+'\nthis.m=Materialersatz;this.en=English;',ctx);
const plain=x=>JSON.parse(JSON.stringify(x));
const run=d=>plain(ctx.en.result(ctx.m.pruefen(ctx.en.input(d))));
test('English example matches original model',()=>{
  assert.deepEqual(plain(ctx.en.input(ctx.en.example())),plain(ctx.m.beispiel));
  assert.equal(run(ctx.en.example()).assignedG,100000);
  assert.equal(run(ctx.en.example()).lots[1].lot,'B09');
});
test('Repeated event and conflicting event remain distinct',()=>{
  const d=plain(ctx.en.example()); d.events.push({...d.events[1]});
  assert.equal(run(d).duplicates,1); d.events[2].grams=1;
  assert.equal(run(d).status,'Review required');
  assert.equal(run(d).issues[0].reason,'Same ID with different content');
});
test('Missing approval and expired approval are explained in English',()=>{
  const d=plain(ctx.en.example()); delete d.events[1].approval;
  assert.equal(run(d).assignedG,70000);
  assert.equal(run(d).issues[0].reason,'No matching substitution approval valid at this time');
  const x=plain(ctx.en.example()); x.approvals[0].untilUTC='2026-12-01T09:00:00Z';
  assert.equal(run(x).assignedG,70000);
});
test('Reversal and quantity cap',()=>{
  const d=plain(ctx.en.example()); d.events.push({id:'S-1',type:'reversal',order:'F-218',operation:'G-10',ref:'E-2',reason:'Wrong lot',time:'2026-12-01T10:00:00Z'});
  assert.equal(run(d).assignedG,70000); assert.equal(run(d).openG,30000);
  const x=plain(ctx.en.example()); x.events.push({...x.events[1],id:'E-3',grams:1});
  assert.equal(run(x).issues[0].reason,'Approval quantity exceeded');
});
test('Mixed duplicate field names fail closed',()=>{
  assert.throws(()=>ctx.en.input({order:{},auftrag:{}}),/Duplicate field/);
});
test('Reversal at the original timestamp is allowed, earlier is rejected',()=>{
  const d=plain(ctx.en.example());
  d.events.push({id:'S-1',type:'reversal',order:'F-218',operation:'G-10',ref:'E-2',reason:'Wrong lot',time:d.events[1].time});
  assert.equal(run(d).assignedG,70000);
  d.events[2].time='2026-12-01T09:00:00Z';
  assert.equal(run(d).assignedG,100000);
  assert.equal(run(d).issues.length,1);
});
