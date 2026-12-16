const {test}=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs"),os=require("node:os"),path=require("node:path");
const {describe,processRow}=require("./austausch.cjs");
const row={tenant:"DEMO-WERK",source:"DEMO-MASCHINE",event:"DEMO-EVENT-1",revision:1,
  order:"DEMO-AUFTRAG",batch:"DEMO-CHARGE",quantity:12,unit:"Stueck"};
function temp(t){
  const p=fs.mkdtempSync(path.join(os.tmpdir(),"anesda-exchange-test-"));
  t.after(()=>fs.rmSync(p,{recursive:true,force:true})); return p;
}
test("lost response survives restart without a duplicate target record",t=>{
  const p=temp(t);
  assert.equal(processRow(p,row,{loseResponse:true}).status,"outcome_unknown");
  delete require.cache[require.resolve("./austausch.cjs")];
  const restarted=require("./austausch.cjs").processRow;
  assert.equal(restarted(p,row).status,"confirmed");
  assert.equal(restarted(p,row).status,"already_confirmed");
  assert.equal(fs.readdirSync(path.join(p,"target")).length,1);
});
test("same key with different content never overwrites",t=>{
  const p=temp(t);
  assert.equal(processRow(p,row).status,"confirmed");
  assert.equal(processRow(p,{...row,quantity:13}).status,"conflict");
  const stored=JSON.parse(fs.readFileSync(path.join(p,"target",describe(row).key+".json")));
  assert.equal(stored.data.quantity,12);
});
test("tenant, source and revision are part of the key",t=>{
  const p=temp(t);
  for(const r of [row,{...row,tenant:"DEMO-OTHER"},{...row,source:"DEMO-OTHER"},{...row,revision:2}])
    assert.equal(processRow(p,r).status,"confirmed");
  assert.equal(fs.readdirSync(path.join(p,"target")).length,4);
});
test("missing target after receipt requires reconciliation",t=>{
  const p=temp(t); processRow(p,row);
  fs.unlinkSync(path.join(p,"target",describe(row).key+".json"));
  assert.equal(processRow(p,row).status,"reconcile_required");
  assert.equal(fs.readdirSync(path.join(p,"target")).length,0);
});
test("invalid inputs do not write anything",t=>{
  const p=temp(t);
  for(const r of [{...row,quantity:-1},{...row,unit:"unknown"},{...row,event:"real-id"},{...row,extra:1}])
    assert.equal(processRow(p,r).status,"invalid");
  assert.equal(fs.readdirSync(p).length,0);
});
test("field order does not change content digest",()=>{
  assert.equal(describe(row).digest,describe(Object.fromEntries(Object.entries(row).reverse())).digest);
});
