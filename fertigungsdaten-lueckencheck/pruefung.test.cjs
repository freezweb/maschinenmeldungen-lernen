const {test}=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const vm=require("node:vm");
const html=fs.readFileSync(require("node:path").join(__dirname,"index.html"),"utf8");
const code=html.match(/<script id="rules">([\s\S]*?)<\/script>/)[1];
const ctx=vm.createContext({});
vm.runInContext(code,ctx);
const assess=x=>vm.runInContext("assess("+JSON.stringify(x)+")",ctx);
test("all valid combinations produce bounded, explicit results",()=>{
  let count=0;
  for(const flow of ["order","batch","counter","delivery"])
  for(const coverage of ["unknown","yes","partial","no"])
  for(const identity of ["unknown","yes","no"])
  for(const receipt of ["unknown","yes","no"])
  for(const repeat of ["unknown","yes","no"]) {
    const r=assess({flow,coverage,identity,receipt,repeat});
    assert.match(r,/Abnahmebeispiel:/);
    assert.match(r,/Verantwortlich festlegen/);
    if(coverage==="yes" && [identity,receipt,repeat].some(x=>x!=="yes"))
      assert.match(r,/noch nicht widerspruchsfrei belegt/);
    if(coverage==="unknown") assert.match(r,/Noch keine individuelle Lücke belegt/);
    count++;
  }
  assert.equal(count,432);
});
test("reject invalid selections including prototype keys",()=>{
  for(const flow of ["__proto__","missing",null])
    assert.throws(()=>assess({flow,coverage:"yes",identity:"yes",receipt:"yes",repeat:"yes"}));
  assert.throws(()=>assess({flow:"batch",coverage:"partial",identity:"partial",receipt:"yes",repeat:"yes"}));
});
test("standalone page has no external script, submission or network requests",()=>{
  assert.doesNotMatch(html,/<script[^>]+src=|<form\b|\bfetch\s*\(|XMLHttpRequest|sendBeacon|localStorage|sessionStorage/i);
});
test("changing input clears stale output and reset clears selections",()=>{
  const events={}, elements={};
  for(const id of ["flow","coverage","identity","receipt","repeat","result","check","reset"])
    elements[id]={value:"",selectedIndex:1,addEventListener:(type,fn)=>{events[id+":"+type]=fn;}};
  const ui=html.match(/<script>\s*([\s\S]*?)<\/script>/)[1];
  const context=vm.createContext({document:{getElementById:id=>elements[id]},assess:()=>"report"});
  vm.runInContext(ui,context);
  events["check:click"](); assert.equal(elements.result.value,"report");
  events["flow:change"](); assert.equal(elements.result.value,"");
  events["reset:click"](); assert.equal(elements.flow.selectedIndex,0);
});
