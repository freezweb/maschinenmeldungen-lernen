"use strict";
const fs = require("node:fs");
const path = require("node:path");
const dir = __dirname;
const read = name => fs.readFileSync(path.join(dir,name),"utf8");
const source = read("pruefung.cjs").replace(/\r\n/g,"\n");
const sample = JSON.stringify(read("demo.csv").replace(/\r\n/g,"\n")).replace(/</g,"\\u003c");
if (/<\/script/i.test(source)) throw new Error("Unsafe inline source");
const html = read("browser-template.html").replace("/* SOURCE */",()=>source).replace("/* SAMPLE */",()=>sample);
const target = path.join(dir,"index.html");
if (process.argv.includes("--check")) {
  if (fs.readFileSync(target,"utf8").replace(/\r\n/g,"\n") !== html.replace(/\r\n/g,"\n")) throw new Error("Browser file differs");
} else fs.writeFileSync(target,html);
