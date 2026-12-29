const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const html = fs.readFileSync(path.join(__dirname, 'index.de.html'), 'utf8');
const core = require(process.argv[2] || './restart-core.js');
assert.match(html, /<html lang="de">/);
assert.match(html, /<script src="restart-core.js"><\/script>/);
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
assert.equal(scripts.length, 1);
const elements = {};
for (const id of ['settings','quantity','fault','conflict','results','summary']) {
  elements[id] = {value:'12', checked:true, children:[], events:{},
    checkValidity:()=>true, addEventListener(type, fn){this.events[type]=fn},
    replaceChildren(){this.children=[]}, append(child){this.children.push(child)}};
}
elements.fault.value='after-booking';
const document = {getElementById:id=>elements[id], createElement:()=>({children:[],append(x){this.children.push(x)}})};
vm.runInNewContext(scripts[0][1], {document, RestartLab:core, setTimeout:fn=>fn()});
assert.equal(elements.results.children.length,2);
assert.equal(elements.results.children[0].children[1].textContent,24);
assert.equal(elements.results.children[1].children[1].textContent,12);
elements.fault.value='after-commit'; elements.settings.events.input();
assert.equal(elements.results.children[0].children[1].textContent,12);
assert.match(elements.summary.textContent,/Sollmenge.*12/);
console.log('German restart UI: 2 scenarios passed');

assert.match(html, /https:\/\/anesda-nord\.de\/projektanfrage\?utm_source=restart-lab&amp;utm_medium=lernwerkzeug&amp;utm_campaign=produktionsmeldungen-replay/);
