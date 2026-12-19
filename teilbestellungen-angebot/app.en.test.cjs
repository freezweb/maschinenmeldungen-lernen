const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const core=fs.readFileSync(path.join(__dirname,'pruefung.js'),'utf8');
const app=fs.readFileSync(path.join(__dirname,'app.en.js'),'utf8');
function page(){
  const elements=Object.fromEntries(['#input','#result','#scenario','#check'].map(k=>[k,{
    value:k==='#scenario'?'split':'',textContent:'',handlers:{},
    addEventListener(type,fn){this.handlers[type]=fn;}
  }]));
  vm.runInNewContext(core+'\n'+app,{document:{querySelector:k=>elements[k]}});
  return elements;
}
for(const [scenario,expected] of [
  ['split','Production preview: 6'],['duplicate','Remaining quantity: 4'],
  ['conflict','Conflicting order identifier'],['over','Orders exceed the quotation quantity']
]){
  test(scenario,()=>{
    const p=page();p['#scenario'].value=scenario;p['#scenario'].handlers.change();
    assert.ok(p['#result'].textContent.includes(expected));
  });
}
test('invalid input is handled locally',()=>{
  const p=page();p['#input'].value='{';p['#check'].handlers.click();
  assert.match(p['#result'].textContent,/Check the JSON/);
});
