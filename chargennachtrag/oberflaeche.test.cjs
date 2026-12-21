'use strict';
const test=require('node:test'), assert=require('node:assert/strict'), fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=n=>fs.readFileSync(path.join(__dirname,n),'utf8');
function page(){
 const html=read('index.html'), elements=Object.fromEntries(['lang','lot','grams','status','add','repeat','reset','result'].map(id=>[id,{textContent:'',value:''}]));
 Object.assign(elements.lot,{value:'LOT-A'});Object.assign(elements.grams,{value:'1000'});Object.assign(elements.status,{value:'completed'});
 const document={documentElement:{lang:'de'},getElementById:id=>elements[id],querySelectorAll:()=>[]};
 const context=vm.createContext({document});
 vm.runInContext(read('modell.js'),context);
 const inline=[null,html.split('<script>')[1].split('</script>')[0]];
 assert.ok(inline);vm.runInContext(inline[1],context);
 return {elements,document};
}
test('initial state and replay preserve balance',()=>{
 const {elements:e}=page();assert.match(e.result.textContent,/LOT-A: 6000 g/);
 e.add.onclick();assert.match(e.result.textContent,/LOT-A: 5000 g/);
 e.repeat.onclick();assert.match(e.result.textContent,/LOT-A: 5000 g/);assert.match(e.result.textContent,/Wiederholung/);
});
test('closed order and reset',()=>{
 const {elements:e}=page();e.status.value='closed';e.add.onclick();
 assert.match(e.result.textContent,/Abschlussprüfung/);assert.match(e.result.textContent,/LOT-A: 6000 g/);
 e.reset.onclick();assert.equal(e.repeat.disabled,true);
});
test('language switch changes result labels',()=>{
 const {elements:e,document}=page();e.lang.onclick();assert.equal(document.documentElement.lang,'en');assert.match(e.result.textContent,/assigned/);
});
test('browser model matches source',()=>{
 assert.equal(read('modell.js'),'(function(){const module={exports:{}};\n'+read('modell.cjs')+'\nglobalThis.FertigungsNachtrag=module.exports;})();\n');
});
