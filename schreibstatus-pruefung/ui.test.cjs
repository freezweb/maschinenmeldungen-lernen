const test=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const WriteReview=require('./review.js');
class Element {
  constructor(){this.children=[];this.handlers={};this.textContent='';this.value='';this.selectedIndex=-1;}
  replaceChildren(...c){this.children=c;if(c.length && c[0].value!==undefined){this.selectedIndex=0;this.value=c[0].value;}}
  append(...c){this.children.push(...c);}
  addEventListener(name,fn){this.handlers[name]=fn;}
  fire(name){this.handlers[name]();}
}
function boot(){
  const elements=new Map(), get=id=>{if(!elements.has(id))elements.set(id,new Element());return elements.get(id);};
  const document={documentElement:{},getElementById:get,createElement:()=>new Element()};
  get('lang').value='de';
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,'ui.js'),'utf8'),{document,WriteReview});
  return {get,document};
}
test('initial example and rejection scenario render',()=>{
  const {get}=boot();
  assert.match(get('status').textContent,/positiv/);
  get('preset').value='1';get('preset').selectedIndex=1;get('preset').fire('change');
  assert.match(get('status').textContent,/Abgleich/);
  assert.equal(get('rows').children[1].children[1].textContent,'Abgelehnt');
});
test('editing invalidates previous result and malformed JSON is rejected',()=>{
  const {get}=boot();
  get('replies').value='{';get('replies').fire('input');
  assert.match(get('status').textContent,/geändert/);assert.equal(get('rows').children.length,0);
  get('check').fire('click');assert.match(get('status').textContent,/Ungültige/);
});
test('language switch retains the result and selected example',()=>{
  const {get,document}=boot();
  get('preset').value='2';get('preset').selectedIndex=2;get('preset').fire('change');
  get('lang').value='en';get('lang').fire('change');
  assert.equal(document.documentElement.lang,'en');
  assert.equal(get('preset').selectedIndex,2);
  assert.equal(get('rows').children[1].children[1].textContent,'Response missing');
});
