const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
test('English standalone exercise responds locally and links the attributed enquiry',()=>{
  const html=fs.readFileSync(path.join(__dirname,'index.en.html'),'utf8');
  assert.match(html,/<html lang="en">/);
  assert.match(html,/utm_source=historian-deadband-learning-en&amp;utm_medium=lernwerkzeug&amp;utm_campaign=historian-alarmdauer/);
  assert.match(html,/https:\/\/anesda-nord.de\/en\/production-software/);
  assert(!/<script[^>]+src=|fetch\(|XMLHttpRequest/.test(html));
  const values={scenario:'pulse',band:'1',threshold:'8.5',delay:'2'},elements={};
  const document={getElementById(id){return elements[id]??={value:values[id]??'',innerHTML:'',textContent:'',
    checkValidity(){return true},addEventListener(type,fn){this[type]=fn}}}};
  const context=vm.createContext({document});
  for(const s of html.matchAll(/<script>([\s\S]*?)<\/script>/g))vm.runInContext(s[1],context);
  assert.match(elements.summary.textContent,/Raw-sample alarm: 6–7 s; archive-model alarm: none/);
  elements.band.value='0';elements.band.input();
  assert.match(elements.summary.textContent,/archive-model alarm: 6–7 s/);
  elements.reset.click();assert.equal(elements.band.value,'1');
});
