"use strict";

// Small, strict CSV reader for the documented offline example.
function parseCsv(input) {
  if (typeof input !== "string" || new TextEncoder().encode(input).length > 131072) throw new Error("CSV size");
  const text = input.replace(/^\uFEFF/, "");
  const rows = [];
  let row = [], field = "", state = "start", pending = false;
  const finishField = () => { row.push(field); field = ""; state = "start"; };
  const finishRow = () => { finishField(); rows.push(row); row = []; pending = false;
    if (rows.length > 501) throw new Error("CSV row limit"); };
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (state === "quoted") {
      if (c === '"') {
        if (text[i+1] === '"') { field += '"'; i++; }
        else state = "closed";
      } else field += c;
      pending = true;
    } else if (c === ";") { finishField(); pending = true; }
    else if (c === "\r" || c === "\n") {
      if (c === "\r" && text[i+1] === "\n") i++;
      finishRow();
    } else if (state === "closed") throw new Error("Unexpected character after quote");
    else if (c === '"') {
      if (state !== "start") throw new Error("Quote inside unquoted field");
      state = "quoted"; pending = true;
    } else { field += c; state = "plain"; pending = true; }
  }
  if (state === "quoted") throw new Error("Unclosed quote");
  if (pending || row.length) finishRow();
  return rows;
}

function review(input) {
  const rows = parseCsv(input);
  const header = ["event_id", "order_id", "batch", "quantity", "note"];
  if (!rows.length || JSON.stringify(rows[0]) !== JSON.stringify(header)) throw new Error("Unexpected header");
  const groups = new Map();
  for (const [index, row] of rows.slice(1).entries()) {
    if (row.length !== 5 || !row[0].trim() || !row[1].trim() || !row[2].trim() ||
        !/^(0|[1-9]\d*)$/.test(row[3]) || !Number.isSafeInteger(Number(row[3]))) {
      throw new Error(`Invalid record ${index+2}`);
    }
    const group = groups.get(row[0]) || [];
    group.push({record:index+2, values:row}); groups.set(row[0], group);
  }
  const accepted = [], duplicates = [], conflicts = [];
  for (const [id, group] of groups) {
    const variants = new Set(group.map(x => JSON.stringify(x.values)));
    if (variants.size > 1) conflicts.push({event_id:id, records:group.map(x=>x.record)});
    else {
      const {values:v,record} = group[0];
      accepted.push({event_id:v[0],order_id:v[1],batch:v[2],quantity:Number(v[3]),note:v[4],record});
      for (const item of group.slice(1)) duplicates.push({event_id:id,record:item.record});
    }
  }
  return {accepted, duplicates, conflicts};
}

if (typeof module !== "undefined" && module.exports) module.exports = {parseCsv, review};
if (typeof require !== "undefined" && require.main === module) {
  try {
    const fs = require("node:fs");
    if (!process.argv[2]) throw new Error("Provide a CSV file");
    console.log(JSON.stringify(review(fs.readFileSync(process.argv[2], "utf8")), null, 2));
  } catch (e) { console.error(e.message); process.exitCode = 1; }
}
