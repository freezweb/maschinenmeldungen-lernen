"use strict";
const { describe } = require("./austausch.cjs");

// Synchronous teaching contract. The source must acknowledge exactly the
// position returned by peek, conditionally and atomically.
function step(source, deliver) {
  const item = source.peek();
  if (item === null) return { status: "empty" };
  if (!item || typeof item.position !== "string" || !item.position || !item.row)
    return { status: "invalid_source" };
  let expected;
  try { expected = describe(item.row); }
  catch { return { status: "invalid_source" }; }

  let receipt;
  try { receipt = deliver(item.row); }
  catch { return { status: "destination_unknown" }; }
  if (!receipt || !["confirmed", "already_confirmed"].includes(receipt.status) ||
      receipt.key !== expected.key || receipt.digest !== expected.digest)
    return { status: "destination_not_confirmed" };

  // A failure here can mean the source advanced and its response was lost.
  // Never infer that the acknowledgement did or did not happen.
  try {
    if (source.ack(item.position) !== true) return { status: "source_reconcile_required" };
  } catch { return { status: "source_ack_unknown" }; }
  return { status: "acknowledged" };
}

module.exports = { step };
