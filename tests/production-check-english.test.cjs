const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const dir = path.join(root, 'produktionsdaten-pruefer');
const german = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
const english = fs.readFileSync(path.join(dir, 'index.en.html'), 'utf8');
const core = html => html.match(/<script>([\s\S]*?)const el=/)[1];
const scenarios = `
const inputs = [
 sample,
 {...sample, ships:sample.ships.replace(';30;Stück',';31;Stück')},
 {...sample, ships:sample.ships.replace(';70;Stück',';70;kg')},
 {...sample, uses:sample.uses.replace('AU-1001','MISSING')},
 {...sample, orders:''},
 {...sample, ships:sample.ships+'\\nLI-01;AU-1001;FL-01;1;Stück'},
 {...sample, orders:'"unclosed'},
 {...sample, ships:sample.ships.replace(';70;Stück',';0;Stück')},
 {...sample, ships:sample.ships.replace('AU-1001','MISSING')}
];
inputs.map(validate);
`;
function evaluate(html) {
  const result = vm.runInNewContext(core(html) + scenarios, {});
  return JSON.parse(JSON.stringify(result));
}
const de = evaluate(german), en = evaluate(english);
assert.equal(de.length, en.length);
for (let i=0; i<de.length; i++) {
  assert.equal(de[i].errors.length, en[i].errors.length);
  assert.deepEqual(de[i].tables, en[i].tables);
  assert.deepEqual(de[i].balances, en[i].balances);
}
for (const id of ['sample','orders','uses','ships','check','clear','result','balances','lot','order','trace']) {
  assert.ok(german.includes('id="'+id+'"') && english.includes('id="'+id+'"'), id);
}
assert.ok(english.includes('<html lang="en">'));
assert.ok(english.includes('Keep the German column names'));
assert.ok(!english.includes(' von '));
const script = english.match(/<script>([\s\S]*?)<\/script>/)[1];
new vm.Script(script);
class Element {
  constructor(){this.value='';this.children=[];this.textContent='';this.files=[];}
  replaceChildren(...v){this.children=v;}
  append(v){this.children.push(v);}
  add(v){this.children.push(v);}
}
const elements = new Map();
const document = {
  getElementById(id){if(!elements.has(id))elements.set(id,new Element());return elements.get(id);},
  createElement(){return new Element();}
};
class Option { constructor(text,value){this.text=text;this.value=value;} }
vm.runInNewContext(script,{document,Option});
document.getElementById('sample').onclick();
assert.ok(document.getElementById('result').children[0].textContent.includes('Structure'));
document.getElementById('lot').value='MAT-01';
document.getElementById('lot').onchange();
assert.ok(document.getElementById('trace').children[0].textContent.includes('Exact material quantities'));
document.getElementById('clear').onclick();
assert.equal(document.getElementById('result').textContent,'No check yet.');
console.log('English production checker: 9 parity scenarios and UI checks passed');
