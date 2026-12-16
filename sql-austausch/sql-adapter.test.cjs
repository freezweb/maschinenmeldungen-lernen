const {test}=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs"),os=require("node:os"),path=require("node:path");
const {postgresql,sqlserver}=require("./sql-adapter.cjs");
const row={tenant:"DEMO-WERK",source:"DEMO-MASCHINE",event:"DEMO-EVENT-1",revision:1,
  order:"DEMO-AUFTRAG",batch:"DEMO-CHARGE",quantity:12,unit:"Stueck"};
test("PostgreSQL engine persists one event across restart and rejects conflicting replay",async t=>{
  const {PGlite}=await import("@electric-sql/pglite");
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),"anesda-pg-demo-"));
  let db=new PGlite(dir);
  t.after(async()=>{await db.close();fs.rmSync(dir,{recursive:true,force:true});});
  await db.exec(fs.readFileSync(path.join(__dirname,"postgresql.sql"),"utf8"));
  const query=(s,p)=>db.query(s,p);
  assert.equal((await postgresql(query,row)).status,"confirmed");
  await db.close(); db=new PGlite(dir);
  assert.equal((await postgresql(query,row)).status,"confirmed");
  assert.equal((await postgresql(query,{...row,quantity:13})).status,"conflict");
  assert.equal((await db.query("SELECT count(*)::int AS n FROM anesda_demo_exchange")).rows[0].n,1);
});
test("SQL Server adapter binds values separately and checks the returned receipt",async()=>{
  const inputs={};
  const request={input:(name,type,value)=>{inputs[name]=value;return request;},
    query:async sql=>{
      assert.match(sql,/UPDLOCK,HOLDLOCK/);
      assert.match(sql,/BEGIN TRANSACTION/);
      assert.match(sql,/COMMIT TRANSACTION/);
      assert.ok(!sql.includes(row.order));
      return {recordset:[{event_key:inputs.key,digest:inputs.digest,payload:inputs.payload}]};
    }};
  const types={Char:n=>n,NVarChar:n=>n,MAX:-1};
  assert.equal((await sqlserver({request:()=>request},types,row)).status,"confirmed");
  const missing={input:()=>missing,query:async()=>({recordset:[]})};
  assert.equal((await sqlserver({request:()=>missing},types,row)).status,"conflict");
});
