'use strict';
const test=require('node:test'), assert=require('node:assert/strict');
const fs=require('node:fs'), path=require('node:path'), vm=require('node:vm');
const {execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'..');
function browser(dir) {
  const html=fs.readFileSync(path.join(root,dir,'index.en.html'),'utf8');
  assert.match(html,/<html lang="en">/);
  const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
  const demo=JSON.stringify(JSON.parse(fs.readFileSync(path.join(root,dir,'demo.json'),'utf8')),null,2);
  const elements=Object.fromEntries(['input','output','summary','check','reset','complete'].map(id=>
    [id,{value:id==='input'?demo:'',textContent:'',addEventListener(_,fn){this.oninput=fn;}}]));
  vm.runInNewContext(script,{document:{getElementById:id=>elements[id]}});
  return {elements,demo};
}
test('English pages match the current source modules',()=>{
  execFileSync(process.execPath,[path.join(__dirname,'build-english-examples.cjs'),'--check']);
});
test('Order example retains original evaluation and handles invalid input',()=>{
  const {elements:e,demo}=browser('fertigungsauftrag-uebergabe');
  e.check.onclick();
  const expected=require('../fertigungsauftrag-uebergabe/core.cjs').evaluate(JSON.parse(demo));
  assert.deepEqual(JSON.parse(e.output.textContent),expected);
  assert.match(e.summary.textContent,/local candidate/);
  e.input.value='{';e.input.oninput();assert.match(e.summary.textContent,/changed input/);
  e.check.onclick();assert.match(e.summary.textContent,/Input rejected/);
  e.reset.onclick();assert.equal(e.input.value,demo);
});
test('Delivery example preserves allocation and completion semantics',()=>{
  const {elements:e,demo}=browser('produktion-bis-lieferung');
  e.check.onclick();
  const flow=require('../produktion-bis-lieferung/pruefung.cjs').pruefen;
  assert.deepEqual(JSON.parse(e.output.textContent),flow(JSON.parse(demo)));
  assert.match(e.summary.textContent,/L-02: 3000 g unallocated/);
  e.complete.onclick();e.check.onclick();
  assert.equal(JSON.parse(e.output.textContent).pruefungenOhneOffenePunkte,true);
  assert.match(e.summary.textContent,/No open checks/);
  e.input.value='{';e.input.oninput();e.check.onclick();assert.match(e.summary.textContent,/Input rejected/);
  e.reset.onclick();assert.equal(e.input.value,demo);
});

test('English inquiries identify each example without transmitting inputs',()=>{
  for(const [dir,source,content] of [
    ['fertigungsauftrag-uebergabe','maschinenmeldungen-auftrag-en','learning-order-en'],
    ['produktion-bis-lieferung','maschinenmeldungen-lieferung-en','learning-delivery-en']]){
    const h=fs.readFileSync(path.join(root,dir,'index.en.html'),'utf8');
    assert.equal(h.split('utm_source='+source+'&amp;utm_medium=lernwerkzeug').length-1,1);
    assert.equal(h.split('utm_content='+content).length-1,1);
    assert.doesNotMatch(h,/\bfetch\s*\(/);
  }
});
