const test = require('node:test');
const assert = require('node:assert/strict');
const {calculate, cents} = require('./model.js');
test('retained rejected stock preserves incoming value', () => {
  const r = calculate({total:120, good:108, rejected:8, pending:4, unitCents:4250});
  assert.equal(r.goodValue, 459000); assert.equal(r.rejectedValue, 34000);
  assert.equal(r.processedValue, 493000); assert.equal(r.goodValue+r.rejectedValue, r.processedValue);
  assert.equal(r.lossScenarioUnitCents, 493000/108);
});
test('pending units excluded and no division by zero', () => {
  const r = calculate({total:10, good:0, rejected:4, pending:6, unitCents:100});
  assert.equal(r.processedValue, 400); assert.equal(r.lossScenarioUnitCents, null);
});
test('reject invalid balances and ranges', () => {
  assert.throws(() => calculate({total:10, good:8, rejected:1, pending:0, unitCents:100}));
  assert.throws(() => calculate({total:10, good:-1, rejected:11, pending:0, unitCents:100}));
  assert.throws(() => calculate({total:10, good:9.5, rejected:.5, pending:0, unitCents:100}));
});
test('decimal prices including zero, rejecting ambiguous inputs', () => {
  assert.equal(cents('42,50'), 4250); assert.equal(cents('0'), 0); assert.equal(cents('1.5'), 150);
  for (const s of ['', '-1', '1e3', '1,234', 'NaN']) assert.throws(() => cents(s));
});
test('browser initializes and renders locally, including invalid input', () => {
  const fs = require('node:fs'), vm = require('node:vm');
  const nodes = new Map();
  function node(id) {
    if (!nodes.has(id)) nodes.set(id, {value:'', children:[], events:{}, textContent:'',
      replaceChildren(){this.children=[]; this.textContent='';},
      append(n){this.children.push(n);}, addEventListener(k, f){this.events[k]=f;}});
    return nodes.get(id);
  }
  for (const [k,v] of Object.entries({total:'120',good:'108',rejected:'8',pending:'4',price:'42.50'})) node(k).value=v;
  const document = {documentElement:{lang:'de'},getElementById:node,createElement:node};
  vm.runInNewContext(fs.readFileSync(require.resolve('./model.js'),'utf8'), {document,Intl});
  assert.equal(node('result').children.length, 1);
  node('good').value='107'; node('calculate').events.click();
  assert.match(node('result').textContent, /Mengensumme/);
  node('reset').events.click();
  assert.equal(node('good').value, '108'); assert.equal(node('result').children.length, 1);
});
