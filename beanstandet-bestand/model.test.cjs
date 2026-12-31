const test = require('node:test');
const assert = require('node:assert/strict');
const {calculate, cents, csv, parseCsv} = require('./model.js');

test('CSV preserves integer cents and exact loss allocation fraction', () => {
  const lines = csv({total:120,good:108,rejected:8,pending:4,unitCents:4250}).split('\r\n');
  assert.equal(lines.length, 3);
  assert.equal(lines[1], '120,108,8,4,4250,459000,34000,493000,493000,108');
  assert.equal(csv({total:10,good:0,rejected:4,pending:6,unitCents:100}).split('\r\n')[1],
    '10,0,4,6,100,0,400,400,,');
  assert.throws(() => csv({total:10,good:8,rejected:1,pending:0,unitCents:100}));
});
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
  node('good').value='107'; node('calculate').events.click();
  assert.equal(node('export').disabled, true);
});

test('CSV download uses current validated inputs and a local blob', () => {
  const fs = require('node:fs'), vm = require('node:vm');
  const nodes = new Map(), downloads = [], blobs = [], revoked = [];
  function node(id) {
    if (!nodes.has(id)) nodes.set(id, {value:'', events:{}, replaceChildren(){}, append(){},
      addEventListener(k,f){this.events[k]=f;}, click(){downloads.push(this.download);}});
    return nodes.get(id);
  }
  for (const [k,v] of Object.entries({total:'120',good:'108',rejected:'8',pending:'4',price:'42.50'})) node(k).value=v;
  const document={documentElement:{lang:'en'},getElementById:node,createElement:node};
  const URL={createObjectURL(b){blobs.push(b);return 'blob:local';},revokeObjectURL(u){revoked.push(u);}};
  vm.runInNewContext(fs.readFileSync(require.resolve('./model.js'),'utf8'),
    {document,Intl,URL,Blob,setTimeout:f=>f()});
  node('export').events.click();
  assert.deepEqual(downloads,['rejected-stock-comparison.csv']);
  assert.equal(blobs.length,1); assert.deepEqual(revoked,['blob:local']);
  node('good').value='107'; node('export').events.click();
  assert.equal(blobs.length,1); assert.equal(node('export').disabled,true);
});

test('CSV round trips including zero good units and UTF-8 BOM', () => {
  for (const v of [
    {total:120,good:108,rejected:8,pending:4,unitCents:4250},
    {total:10,good:0,rejected:4,pending:6,unitCents:100}
  ]) {
    assert.deepEqual(parseCsv(csv(v)),v);
    assert.deepEqual(parseCsv('\uFEFF'+csv(v).replace(/\r\n/g,'\n')),v);
  }
});

test('CSV import rejects altered calculations, formulas, extra rows and oversized input', () => {
  const data=csv({total:120,good:108,rejected:8,pending:4,unitCents:4250});
  for (const bad of [data.replace('459000','459001'), data.replace('120,','=1+1,'),
    data+'1,2,3\r\n', data.replace('120,','0120,'), data+' '.repeat(4097), '']) {
    assert.throws(() => parseCsv(bad));
  }
});

test('browser imports locally and preserves inputs on invalid files', async () => {
  const fs=require('node:fs'), vm=require('node:vm'), nodes=new Map();
  function node(id) {
    if(!nodes.has(id)) nodes.set(id,{value:'',events:{},replaceChildren(){},append(){},
      addEventListener(k,f){this.events[k]=f;}});
    return nodes.get(id);
  }
  for(const [k,v] of Object.entries({total:120,good:108,rejected:8,pending:4,price:'42.50'})) node(k).value=String(v);
  const document={documentElement:{lang:'de'},getElementById:node,createElement:node};
  vm.runInNewContext(fs.readFileSync(require.resolve('./model.js'),'utf8'),{document,Intl});
  const v={total:10,good:0,rejected:4,pending:6,unitCents:100}, data=csv(v);
  node('import').files=[{size:data.length,text:async()=>data}];
  await node('import').events.change();
  assert.equal(node('total').value,'10'); assert.equal(node('price').value,'1.00');
  node('import').files=[{size:3,text:async()=>'bad'}];
  await node('import').events.change();
  assert.equal(node('total').value,'10'); assert.match(node('import-status').textContent,/unverändert/);
});
