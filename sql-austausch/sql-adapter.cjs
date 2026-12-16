"use strict";
const {describe}=require("./austausch.cjs");
function checkReceipt(receipt,d){
  if(!receipt || receipt.event_key!==d.key || receipt.digest!==d.digest ||
     receipt.payload!==JSON.stringify(d.data)) return {status:"conflict"};
  return {status:"confirmed",key:d.key,digest:d.digest};
}
// query has the pg-compatible signature (text, values) => Promise<{rows}>.
async function postgresql(query,row){
  const d=describe(row), payload=JSON.stringify(d.data);
  await query("INSERT INTO anesda_demo_exchange (event_key,digest,payload) VALUES ($1,$2,$3) ON CONFLICT (event_key) DO NOTHING",
    [d.key,d.digest,payload]);
  const result=await query("SELECT event_key,digest,payload FROM anesda_demo_exchange WHERE event_key=$1",[d.key]);
  return checkReceipt(result.rows[0],d);
}
// pool and sql are the caller's connected mssql pool and mssql type definitions.
async function sqlserver(pool,sql,row){
  const d=describe(row);
  const result=await pool.request()
    .input("key",sql.Char(64),d.key)
    .input("digest",sql.Char(64),d.digest)
    .input("payload",sql.NVarChar(sql.MAX),JSON.stringify(d.data))
    .query(`
      SET NOCOUNT ON;
      SET XACT_ABORT ON;
      BEGIN TRY
        BEGIN TRANSACTION;
        IF NOT EXISTS (SELECT 1 FROM dbo.anesda_demo_exchange WITH (UPDLOCK,HOLDLOCK) WHERE event_key=@key)
          INSERT INTO dbo.anesda_demo_exchange (event_key,digest,payload) VALUES (@key,@digest,@payload);
        SELECT event_key,digest,payload FROM dbo.anesda_demo_exchange WHERE event_key=@key;
        COMMIT TRANSACTION;
      END TRY
      BEGIN CATCH
        IF XACT_STATE() <> 0 ROLLBACK TRANSACTION;
        THROW;
      END CATCH;
    `);
  return checkReceipt(result.recordset?.[0],d);
}
module.exports={postgresql,sqlserver};
