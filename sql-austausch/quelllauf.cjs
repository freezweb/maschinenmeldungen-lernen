"use strict";
const {describe}=require("./austausch.cjs");

// Source contract: cursor() returns the last acknowledged contiguous sequence.
// next(cursor) returns the next immutable envelope, or null.
// acknowledge(expected, sequence, receipt) must atomically compare the cursor
// and bind the receipt to that exact source record. A false result means a race.
// The target must implement the atomic, idempotent SQL receipt contract.
async function step(source, target, scope) {
  const cursor=await source.cursor();
  if(!Number.isSafeInteger(cursor)||cursor<0) return {status:"invalid_cursor"};
  const envelope=await source.next(cursor);
  if(envelope===null) return {status:"idle"};
  if(!envelope || !Number.isSafeInteger(envelope.sequence) ||
     envelope.sequence!==cursor+1) return {status:"sequence_gap"};
  let d;
  try { d=describe(envelope.row); } catch { return {status:"invalid_record"}; }
  if(d.data.tenant!==scope.tenant || d.data.source!==scope.source)
    return {status:"scope_mismatch"};
  let receipt;
  try { receipt=await target(envelope.row); }
  catch { return {status:"target_outcome_unknown"}; }
  if(!receipt || receipt.status!=="confirmed" ||
     receipt.key!==d.key || receipt.digest!==d.digest)
    return {status:"target_not_confirmed"};
  try {
    const updated=await source.acknowledge(cursor,envelope.sequence,
      {key:d.key,digest:d.digest});
    return {status:updated===true?"acknowledged":"source_reconcile_required"};
  } catch { return {status:"source_reconcile_required"}; }
}
module.exports={step};
