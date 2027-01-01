const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
test('Zuordnung ändern, zurücksetzen und Bericht lokal anbieten',()=>{
  class Element {
    constructor(tag){this.tag=tag;this.children=[];this.handlers={};this.textContent='';}
    append(...x){this.children.push(...x);}
    replaceChildren(...x){this.children=x;}
    addEventListener(name,fn){this.handlers[name]=fn;}
    click(){if(this.handlers.click)this.handlers.click();else if(this.tag==='a')downloads.push(this.download);}
  }
  const ids=Object.fromEntries(['mappings','status','rows','totals','save','reset'].map(k=>[k,new Element(k)]));
  const downloads=[], blobs=[];
  const context={BomPruefung:require('./pruefung.js'),
    document:{getElementById:k=>ids[k],createElement:k=>new Element(k)},
    Blob:class {constructor(parts){blobs.push(parts);}},
    URL:{createObjectURL:()=> 'blob:local',revokeObjectURL:()=>{}},
    setTimeout:fn=>fn()};
  vm.runInNewContext(fs.readFileSync(require.resolve('./ui.js'),'utf8'),context);
  assert.match(ids.status.textContent,/vollständig/);
  const field=ids.mappings.children[2], input=field.children[1].children[0];
  input.value=''; input.handlers.input();
  assert.match(ids.status.textContent,/Klärung erforderlich/);
  assert.equal(ids.rows.children.length,5);
  ids.reset.click(); assert.match(ids.status.textContent,/vollständig/);
  ids.save.click(); assert.deepEqual(downloads,['stuecklisten-pruefbericht.json']);
  const saved=JSON.parse(blobs[0][0]);
  assert.equal(saved.result.readyForReview,true);
});
