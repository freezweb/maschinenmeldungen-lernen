"use strict";
const fs = require("node:fs");
const {plan} = require("./plan.js");
try {
  const file = process.argv[2] || require("node:path").join(__dirname, "demo.json");
  if (fs.statSync(file).size > 128 * 1024) throw new Error("Datei zu groß.");
  console.log(JSON.stringify(plan(JSON.parse(fs.readFileSync(file, "utf8"))), null, 2));
} catch (e) { console.error(e.message); process.exitCode = 2; }
