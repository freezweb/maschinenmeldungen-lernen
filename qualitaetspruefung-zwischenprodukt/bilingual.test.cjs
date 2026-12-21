const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const read=name=>fs.readFileSync(path.join(__dirname,name),'utf8');
const pages=['index.html','index.en.html'].map(read);
function rules(html){
  const m=html.match(/<script id="rules">([\s\S]*?)<\/script>/);assert.ok(m);
  const c=vm.createContext({});vm.runInContext(m[1],c,{timeout:1000});return c.assess;
}
test('both languages apply identical rules to every offered combination',()=>{
  const [de,en]=pages.map(rules);
  const jobs=[{name:'JC-17',finishedGood:'ZUSCHNITT-A',productionItem:'FERTIG-B'},
              {name:'JC-18',finishedGood:null,productionItem:'FERTIG-B'}];
  let count=0;
  for(const job of jobs)for(const item of ['ZUSCHNITT-A','FERTIG-B','ANDERER-C'])
    for(const [referenceType,referenceName] of [['Job Card',job.name],['Job Card','JC-99'],['Work Order','WO-42']]){
      const input={item,referenceType,referenceName};const a=de(job,input),b=en(job,input);
      assert.equal(a.expected,b.expected);assert.equal(a.matches,b.matches);assert.equal(a.errors.length,b.errors.length);count++;
    }
  assert.equal(count,18);
});
function browser(html){
  const elements={};
  const defaults={job:'intermediate',item:'ZUSCHNITT-A',reference:'matching'};
  for(const id of ['job','item','reference','check','reset','result','details'])elements[id]={
    value:defaults[id]||'',textContent:'',children:[],handlers:{},
    addEventListener(type,fn){this.handlers[type]=fn},replaceChildren(){this.children=[]},append(x){this.children.push(x)}
  };
  const document={getElementById:id=>elements[id],createElement:()=>({textContent:''})};
  const c=vm.createContext({document});
  for(const m of html.matchAll(/<script(?: id="rules")?>([\s\S]*?)<\/script>/g))vm.runInContext(m[1],c,{timeout:1000});
  return elements;
}
test('both interfaces check changed inputs and reset the example',()=>{
  for(const html of pages){
    const e=browser(html);assert.ok(e.result.textContent);const initial=e.result.textContent;
    e.item.value='ANDERER-C';e.check.handlers.click();assert.notEqual(e.result.textContent,initial);
    assert.ok(e.details.children.length>=2);e.reset.handlers.click();assert.equal(e.result.textContent,initial);
  }
});
test('language links point to the matching local pages',()=>{
  assert.match(pages[0],/href="index\.en\.html"/);assert.match(pages[1],/href="index\.html"/);
});
