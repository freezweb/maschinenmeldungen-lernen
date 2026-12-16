"use strict";
const fs = require("node:fs");
const path = require("node:path");
const dir = __dirname;
const read = p => fs.readFileSync(p, "utf8").replace(/\r\n/g, "\n");
const core = (p) => {
  const source = read(p);
  const marker = "\nmodule.exports = ";
  if (source.split(marker).length !== 2) throw new Error("Exportgrenze fehlt.");
  return source.split(marker)[0];
};
const parser = core(path.join(dir, "csv.cjs"));
const sizeCheck = 'Buffer.byteLength(text, "utf8")';
if (parser.split(sizeCheck).length !== 2) throw new Error("UTF-8-Prüfung fehlt.");
const logic = core(path.join(dir, "../raw-io-impulse/pruefung.cjs")) + "\n" +
  parser.replace(sizeCheck, "new TextEncoder().encode(text).length");
const demo = read(path.join(dir, "demo.csv"));
const template = read(path.join(dir, "browser-template.html"));
if (template.split("/* CORE */").length !== 2 || template.split("/* DEMO */").length !== 2)
  throw new Error("Vorlagenmarker fehlen.");
const html = template.replace("/* CORE */", logic).replace("/* DEMO */",
  "const DEMO = " + JSON.stringify(demo).replace(/</g, "\\u003c") + ";");
const output = path.join(dir, "index.html");
if (process.argv.includes("--check")) {
  if (read(output) !== html) throw new Error("Browserdatei ist nicht aktuell.");
} else fs.writeFileSync(output, html, "utf8");
