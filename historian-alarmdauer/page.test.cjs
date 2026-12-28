const test=require('node:test'), assert=require('node:assert/strict');
const fs=require('node:fs'), path=require('node:path'), vm=require('node:vm');
test('standalone page renders and responds to settings without a network',()=>{
  const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
  assert(!/<script[^>]+src=|fetch\(|XMLHttpRequest/.test(html));
  const values={scenario:'pulse',band:'1',threshold:'8.5',delay:'2'}, elements={};
  const document={getElementById(id){return elements[id]??={value:values[id]??'',innerHTML:'',textContent:'',
    checkValidity(){return true},addEventListener(type,fn){this[type]=fn}}}};
  const context=vm.createContext({document});
  for(const s of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) vm.runInContext(s[1],context);
  assert.match(elements.summary.textContent,/Alarm aus Rohwerten: 6–7 s; aus Archivmodell: keiner/);
  elements.band.value='0';elements.band.input();
  assert.match(elements.summary.textContent,/aus Archivmodell: 6–7 s/);
  elements.reset.click();
  assert.equal(elements.band.value,'1');
});
