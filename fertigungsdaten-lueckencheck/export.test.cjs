const {test}=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs"),vm=require("node:vm");
const html=fs.readFileSync(require("node:path").join(__dirname,"index.html"),"utf8");
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
function setup(){
 const events={},elements={},downloads=[],revoked=[];
 for(const id of ["download","result","check","reset","flow","coverage","identity","receipt","repeat"])
  elements[id]={value:"",disabled:true,addEventListener:(type,fn)=>{events[id+":"+type]=fn;}};
 const doc={getElementById:id=>elements[id],createElement:()=>({click(){downloads.push({href:this.href,name:this.download});}})};
 class BlobStub {constructor(parts,options){this.parts=parts;this.options=options;}}
 let blob;
 const URL={createObjectURL:b=>{blob=b;return "blob:local";},revokeObjectURL:u=>revoked.push(u)};
 vm.runInNewContext(scripts.at(-1)[1],{document:doc,URL,Blob:BlobStub,setTimeout:f=>f()});
 return {events,elements,downloads,revoked,getBlob:()=>blob};
}
test("download only after generated result and invalidate on changes",()=>{
 const s=setup();s.events["download:click"]();assert.equal(s.downloads.length,0);
 s.elements.result.value="Prüfung";s.events["check:click"]();assert.equal(s.elements.download.disabled,false);
 s.events["download:click"]();assert.equal(s.downloads[0].name,"fertigungsdaten-arbeitsblatt.txt");
 assert.equal(s.getBlob().parts[0],"Prüfung\n");assert.deepEqual(s.revoked,["blob:local"]);
 s.events["flow:change"]();assert.equal(s.elements.download.disabled,true);
 s.events["reset:click"]();assert.equal(s.elements.download.disabled,true);
});
test("no transmission or external script added",()=>{
 assert.doesNotMatch(html,/<script[^>]+src=|<form\b|\bfetch\s*\(|XMLHttpRequest|sendBeacon|localStorage|sessionStorage/i);
});
