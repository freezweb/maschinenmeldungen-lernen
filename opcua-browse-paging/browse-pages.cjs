"use strict";

// Teaching helper for one node ID and a node-opcua session.
async function browsePages(session, nodeId, maxPages = 1000) {
  if (!Number.isSafeInteger(maxPages) || maxPages < 1) throw Error("INVALID_PAGE_LIMIT");
  let point = null;
  const references = [];
  try {
    let result = await session.browse(nodeId);
    for (let page = 1; ; page++) {
      point = result.continuationPoint?.length ? result.continuationPoint : null;
      if (!result.statusCode?.isGood()) throw Error("BROWSE_STATUS_NOT_GOOD");
      references.push(...(result.references || []));
      if (!point) return references;
      if (page >= maxPages) throw Error("BROWSE_PAGE_LIMIT");
      result = await session.browseNext(point, false);
    }
  } finally {
    if (point) {
      // Best effort when pagination fails or the local limit is reached.
      try { await session.browseNext(point, true); } catch { /* preserve original error */ }
    }
  }
}

module.exports = { browsePages };
