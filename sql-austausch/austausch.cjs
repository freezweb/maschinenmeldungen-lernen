"use strict";
const fs=require("node:fs");
const path=require("node:path");
const crypto=require("node:crypto");
const hash=s=>crypto.createHash("sha256").update(s).digest("hex");
const fields=["tenant","source","event","revision","order","batch","quantity","unit"];
function normalize(row){
  if(!row || typeof row!=="object" || Object.keys(row).length!==fields.length ||
     fields.some(k=>!Object.hasOwn(row,k))) throw Error("INVALID_FIELDS");
  for(const k of ["tenant","source","event","order","batch"])
    if(typeof row[k]!=="string" || !/^DEMO-[A-Z0-9-]{1,48}$/.test(row[k])) throw Error("INVALID_IDENTIFIER");
  if(!Number.isSafeInteger(row.revision)||row.revision<1||row.revision>10000 ||
     !Number.isSafeInteger(row.quantity)||row.quantity<1||row.quantity>1000000 ||
     !["Stueck","kg"].includes(row.unit)) throw Error("INVALID_VALUE");
  return Object.fromEntries(fields.map(k=>[k,row[k]]));
}
function describe(row){
  const data=normalize(row);
  const key=hash(JSON.stringify([data.tenant,data.source,data.event,data.revision]));
  return {key,digest:hash(JSON.stringify(data)),data};
}
function read(file){
  try{return JSON.parse(fs.readFileSync(file,"utf8"));}
  catch(e){if(e.code==="ENOENT") return null; throw e;}
}
// Publish a complete immutable record without replacing an existing one.
function insertOnce(dir,key,value){
  fs.mkdirSync(dir,{recursive:true});
  const file=path.join(dir,key+".json");
  const tmp=path.join(dir,"."+crypto.randomUUID()+".tmp");
  let fd;
  try{
    fd=fs.openSync(tmp,"wx",0o600);
    fs.writeFileSync(fd,JSON.stringify(value)); fs.fsyncSync(fd);
    fs.closeSync(fd); fd=undefined;
    try{fs.linkSync(tmp,file);}catch(e){if(e.code!=="EEXIST") throw e;}
    return read(file);
  }finally{
    if(fd!==undefined) fs.closeSync(fd);
    try{fs.unlinkSync(tmp);}catch(e){if(e.code!=="ENOENT") throw e;}
  }
}
function processRow(root,row,options={}){
  let d;
  try{d=describe(row);}catch(e){return {status:"invalid",reason:e.message};}
  const remote=path.join(root,"target"), local=path.join(root,"receipts");
  const existing=read(path.join(local,d.key+".json"));
  if(existing){
    if(existing.digest!==d.digest) return {status:"conflict"};
    const target=read(path.join(remote,d.key+".json"));
    if(!target || target.digest!==d.digest) return {status:"reconcile_required"};
    return {status:"already_confirmed"};
  }
  const receipt=insertOnce(remote,d.key,d);
  if(receipt.digest!==d.digest) return {status:"conflict"};
  // Simulate a lost response after the target has committed.
  if(options.loseResponse) return {status:"outcome_unknown"};
  const saved=insertOnce(local,d.key,{key:d.key,digest:d.digest});
  if(saved.digest!==d.digest) return {status:"conflict"};
  return {status:"confirmed"};
}
module.exports={normalize,describe,processRow};
