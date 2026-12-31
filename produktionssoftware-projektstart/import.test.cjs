const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const values = {process:'Shift list',outcome:'Trace lots',flow:['from','batch'],
  systems:'ERP',exception:'Review',acceptance:'No double count',owner:'Planning'};
for (const name of ['brief.js','brief.en.js']) {
  const file = path.join(__dirname,name);
  const api = require(file);
  test(name+' round trip', () => {
    const data = api.buildStructured(values);
    assert.deepEqual(api.parseStructured(JSON.stringify(data)),values);
    for (const bad of [null, [], {...data,schemaVersion:2}, {...data,flows:['__proto__']},
      {...data,flows:['from','from']}, {...data,workflow:''}, {...data,owner:'x'.repeat(121)},
      {...data,systems:3}]) {
      assert.throws(() => api.parseStructured(JSON.stringify(bad)));
    }
    assert.throws(() => api.parseStructured('x'.repeat(65537)));
    assert.throws(() => api.parseStructured('{'));
  });
  test(name+' imports locally with replacement consent', async () => {
    const handlers = {}, elements = {};
    function element(id) {
      return elements[id] ||= {value:'',hidden:true,files:[],textContent:'',
        classList:{add(){},remove(){}},scrollIntoView(){},
        addEventListener(type,fn){handlers[id+':'+type]=fn;}};
    }
    const fields = Object.fromEntries(['process','outcome','systems','exception','acceptance','owner'].map(k=>[k,{value:''}]));
    const checks = ['from','to','batch','other'].map(value=>({value,checked:false}));
    Object.assign(element('brief-form'),{elements:fields,querySelectorAll(){return checks;}});
    const document={getElementById:element,body:{classList:{add(){},remove(){}}}};
    let allow=false;
    const window={addEventListener(){},confirm(){return allow;}};
    vm.runInNewContext(fs.readFileSync(file,'utf8'),{document,window});
    const input=element('import-json');
    input.files=[{size:100,text:async()=>JSON.stringify(api.buildStructured(values))}];
    await handlers['import-json:change']();
    assert.equal(fields.process.value,values.process);
    fields.process.value='Keep this';
    await handlers['import-json:change']();
    assert.equal(fields.process.value,'Keep this');
    allow=true;
    await handlers['import-json:change']();
    assert.equal(fields.process.value,values.process);
    assert.deepEqual(checks.filter(c=>c.checked).map(c=>c.value),values.flow);
    input.files=[{size:65537,text:async()=>{throw Error('must not read');}}];
    await handlers['import-json:change']();
    assert.equal(element('flow-error').hidden,false);
    assert.equal(fields.process.value,values.process);
  });
}
