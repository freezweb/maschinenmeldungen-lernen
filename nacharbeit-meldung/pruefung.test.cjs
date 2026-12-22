const test = require('node:test');
const assert = require('node:assert/strict');
const { pruefen } = require('./pruefung.js');
const demo = require('./demo.json');
const row = (id, piece, attempt, result, source = 'M1') => ({source, id, piece, attempt, result});
test('demo distinguishes rework, retransmission, scrap and conflict', () => {
  const r = pruefen(demo);
  assert.deepEqual([r.good,r.scrap,r.open,r.conflict,r.repeats], [1,1,1,1,2]);
});
test('reordered attempts are evaluated by explicit attempt number', () => {
  assert.equal(pruefen([row('b','P',2,'pass'),row('a','P',1,'rework')]).good,1);
});
test('missing attempt and multiple event IDs for one attempt remain conflicts', () => {
  assert.equal(pruefen([row('a','P',2,'pass')]).conflict,1);
  assert.equal(pruefen([row('a','P',1,'pass'),row('b','P',1,'pass')]).conflict,1);
});
test('a later attempt after a terminal result is not counted', () => {
  assert.equal(pruefen([row('a','P',1,'pass'),row('b','P',2,'pass')]).conflict,1);
});
test('event identifiers are scoped to source and collisions block both pieces', () => {
  assert.equal(pruefen([row('a','P',1,'pass'),row('a','Q',1,'pass','M2')]).good,2);
  assert.equal(pruefen([row('a','P',1,'pass'),row('a','Q',1,'pass')]).conflict,2);
});
test('missing identifiers are not inferred', () => {
  const r=pruefen([row('','P',1,'pass'),row('x','',1,'pass')]);
  assert.equal(r.good,0); assert.equal(r.conflict,1); assert.equal(r.unassigned,2);
});
test('browser data and local fixture agree', () => {
  const html = require('node:fs').readFileSync(require('node:path').join(__dirname,'index.html'),'utf8');
  const literal = html.match(/const data = (\[[\s\S]*?\]);/)[1];
  const browser = require('node:vm').runInNewContext('JSON.stringify('+literal+')');
  assert.deepEqual(JSON.parse(browser),demo);
});
test('browser renders all cases and filters without a network', () => {
  const html=require('node:fs').readFileSync(require('node:path').join(__dirname,'index.html'),'utf8');
  const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
  class Element {
    constructor(){this.children=[];this.textContent='';}
    replaceChildren(){this.children=[];}
    append(child){this.children.push(child);}
  }
  const elements=Object.fromEntries(['rows','results','summary','full','repeat','conflict'].map(k=>[k,new Element()]));
  const document={getElementById:k=>elements[k],createElement:()=>new Element()};
  require('node:vm').runInNewContext(script,{document,Nacharbeit:{pruefen}});
  assert.equal(elements.rows.children.length,8);
  assert.match(elements.summary.textContent,/Gut 1.*Konflikte 1/);
  elements.repeat.onclick(); assert.equal(elements.rows.children.length,4);
  assert.match(elements.summary.textContent,/Wiederholungen 2/);
  elements.conflict.onclick(); assert.match(elements.summary.textContent,/Konflikte 1/);
});
