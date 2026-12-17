"use strict";
const {test}=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs"),os=require("node:os"),path=require("node:path");
const {step}=require("./quelllauf.cjs");
const {postgresql}=require("./sql-adapter.cjs");
const {describe}=require("./austausch.cjs");
test("lost SQL receipt and reopened target keep one row before source acknowledgement",async t=>{
  const {PGlite}=await import("@electric-sql/pglite");
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),"anesda-source-sql-"));
  let db=new PGlite(dir), cursor=0;
  t.after(async()=>{await db.close();fs.rmSync(dir,{recursive:true,force:true});});
  await db.exec(fs.readFileSync(path.join(__dirname,"postgresql.sql"),"utf8"));
  const scope={tenant:"DEMO-WERK",source:"DEMO-MASCHINE"};
  const row={...scope,event:"DEMO-EVENT-1",revision:1,order:"DEMO-AUFTRAG",
    batch:"DEMO-CHARGE",quantity:12,unit:"Stueck"};
  const d=describe(row);
  const source={cursor:async()=>cursor,next:async c=>c===0?{sequence:1,row}:null,
    acknowledge:async (expected,sequence,receipt)=>{
      if(cursor!==expected || sequence!==expected+1 ||
         receipt.key!==d.key || receipt.digest!==d.digest) return false;
      cursor=sequence; return true;
    }};
  const target=r=>postgresql((sql,params)=>db.query(sql,params),r);
  const lost=async r=>{await target(r);throw Error("lost");};
  assert.equal((await step(source,lost,scope)).status,"target_outcome_unknown");
  assert.equal(cursor,0);
  await db.close(); db=new PGlite(dir);
  assert.equal((await step(source,target,scope)).status,"acknowledged");
  assert.equal(cursor,1);
  assert.equal((await db.query("SELECT count(*)::int AS n FROM anesda_demo_exchange")).rows[0].n,1);
});
