const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

for (const name of ['brief.js','brief.en.js']) {
  test(name+' copies only a current summary and selects it on failure', async () => {
    const handlers = {}, elements = {};
    function element(id) {
      return elements[id] ||= {value:'',hidden:true,textContent:'',focused:false,selected:false,
        classList:{add(){},remove(){}},focus(){this.focused=true;},select(){this.selected=true;},
        addEventListener(type,fn){handlers[id+':'+type]=fn;}};
    }
    const document={getElementById:element,body:{classList:{add(){},remove(){}}}};
    const window={addEventListener(){}};
    const copied=[];
    let allowed=true;
    const navigator={clipboard:{async writeText(text){if(!allowed)throw Error('denied');copied.push(text);}}};
    vm.runInNewContext(fs.readFileSync(path.join(__dirname,name),'utf8'),{document,window,navigator});
    const click=handlers['copy-summary:click'];
    element('preview').value='Local summary';
    await click();
    assert.deepEqual(copied,[]);
    element('result').hidden=false;
    await click();
    assert.deepEqual(copied,['Local summary']);
    assert.ok(element('copy-status').textContent);
    allowed=false;
    await click();
    assert.equal(element('preview').focused,true);
    assert.equal(element('preview').selected,true);
    handlers['brief-form:input']();
    assert.equal(element('copy-status').textContent,'');
    assert.equal(element('result').hidden,true);
    assert.equal(element('preview').value,'');
  });
}
