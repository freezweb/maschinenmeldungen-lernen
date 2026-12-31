const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = __dirname;
const values = {process:'  Shift list  ',outcome:'Trace lots',flow:['batch','from','unknown'],
  systems:' ERP ',exception:'Review',acceptance:'No double count',owner:'Planning'};
for (const name of ['brief.js','brief.en.js']) {
  const source = fs.readFileSync(path.join(root,name),'utf8');
  const {buildStructured,inquiryUrl} = require(path.join(root,name));
  test(name+' validates and exports stable structured fields', () => {
    assert.deepEqual(buildStructured(values), {schemaVersion:1,workflow:'Shift list',outcome:'Trace lots',
      flows:['from','batch'],systems:'ERP',exception:'Review',acceptance:'No double count',owner:'Planning'});
    assert.throws(() => buildStructured({...values,acceptance:''}));
    assert.throws(() => buildStructured({...values,flow:['unknown']}));
    assert.ok(!inquiryUrl(values.flow).includes('Shift'));
  });
  test(name+' exports only on explicit click and clears on editing', async () => {
    const handlers=new Map(), elements=new Map(), downloads=[], blobs=[], revoked=[];
    function element(id) {
      if (!elements.has(id)) elements.set(id,{hidden:id==='result',value:'',textContent:'',
        classList:{add(){},remove(){}},scrollIntoView(){},
        addEventListener(type,fn){handlers.set(id+':'+type,fn);}});
      return elements.get(id);
    }
    const document={getElementById:element,body:{classList:{add(){},remove(){}}},
      createElement(){return {click(){downloads.push(this.download);}};}};
    class FormData {
      entries(){return Object.entries(values).filter(([k])=>k!=='flow');}
      getAll(k){return k==='flow'?values.flow:[];}
    }
    const URL={createObjectURL(blob){blobs.push(blob);return 'blob:local';},revokeObjectURL(u){revoked.push(u);}};
    const window={addEventListener(){}};
    vm.runInNewContext(source,{document,window,FormData,Blob,URL,setTimeout:fn=>fn()});
    handlers.get('download-json:click')();
    assert.equal(downloads.length,0);
    handlers.get('brief-form:submit')({preventDefault(){}});
    assert.equal(downloads.length,0);
    handlers.get('download-json:click')();
    assert.deepEqual(downloads,['production-software-project-start.json']);
    assert.deepEqual(JSON.parse(await blobs[0].text()),buildStructured(values));
    assert.deepEqual(revoked,['blob:local']);
    handlers.get('brief-form:input')();
    handlers.get('download-json:click')();
    assert.equal(downloads.length,1);
  });
}
