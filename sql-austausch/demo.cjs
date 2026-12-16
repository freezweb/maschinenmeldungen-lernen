"use strict";
const fs=require("node:fs"), os=require("node:os"), path=require("node:path");
const {processRow}=require("./austausch.cjs");
const root=fs.mkdtempSync(path.join(os.tmpdir(),"anesda-exchange-demo-"));
const row={tenant:"DEMO-WERK",source:"DEMO-MASCHINE",event:"DEMO-EVENT-1",revision:1,
  order:"DEMO-AUFTRAG",batch:"DEMO-CHARGE",quantity:12,unit:"Stueck"};
console.log("1. Antwort verloren:",processRow(root,row,{loseResponse:true}));
console.log("2. Wiederanlauf:",processRow(root,row));
console.log("3. Identische Wiederholung:",processRow(root,row));
console.log("4. Widerspruch:",processRow(root,{...row,quantity:13}));
console.log("Nur lokale Beispieldateien:",root);
