const test = require('node:test');
const assert = require('node:assert/strict');
const {calculate, quantityCsv} = require('./core.js');
const sample = {order:100, previousGood:82, previousScrap:8, currentGood:35, currentScrap:2, requested:50};
test('partial completion and scrap leave 45 transferable pieces', () => {
  assert.deepEqual(calculate(sample), {available:45,previousOpen:10,currentProcessed:37,requestedAllowed:false,excess:5});
});
test('exact boundary and zero availability', () => {
  assert.equal(calculate({...sample,requested:45}).requestedAllowed,true);
  assert.equal(calculate({...sample,currentGood:80,requested:0}).available,0);
});
test('invalid upstream and downstream totals are rejected', () => {
  assert.throws(() => calculate({...sample,previousGood:95}));
  assert.throws(() => calculate({...sample,currentGood:82}));
});
test('invalid inputs are rejected', () => {
  for (const value of [-1, 1.5, NaN, Infinity, '3', 1000000001])
    assert.throws(() => calculate({...sample,requested:value}));
  assert.throws(() => calculate({...sample,order:0}));
});
test('browser initial result, check and reset work without a network', () => {
  const vm = require('node:vm');
  const fs = require('node:fs');
  const elements = Object.fromEntries(['order','previousGood','previousScrap','currentGood','currentScrap','requested','check','reset','export','result'].map(id => [id, {
    value: String(sample[id] ?? ''), get valueAsNumber() { return this.value === '' ? NaN : Number(this.value); },
    addEventListener(type, fn) { this[type] = fn; }, textContent: ''
  }]));
  const context = vm.createContext({document:{getElementById:id => elements[id]}});
  vm.runInContext(fs.readFileSync(__dirname+'/core.js','utf8'), context);
  vm.runInContext(fs.readFileSync(__dirname+'/ui.js','utf8'), context);
  assert.match(elements.result.textContent,/Verfügbar: 45/);
  elements.requested.value = '45'; elements.check.click();
  assert.match(elements.result.textContent,/liegt innerhalb/);
  elements.reset.click(); assert.match(elements.result.textContent,/um 5 Stück/);
});

test('CSV uses fixed columns, UTF-8 BOM, semicolons and CRLF', () => {
  const csv = quantityCsv(sample);
  assert.ok(csv.startsWith('\uFEFFAuftragsmenge;'));
  assert.ok(csv.endsWith('100;82;8;35;2;50;45;überschritten\r\n'));
  assert.ok(quantityCsv({...sample,requested:45}).endsWith('45;45;innerhalb\r\n'));
  assert.throws(() => quantityCsv({...sample,requested:'=1+1'}));
  assert.throws(() => quantityCsv({...sample,previousGood:100}));
});

test('export creates a local download only for valid quantities', () => {
  const vm = require('node:vm'), fs = require('node:fs');
  let downloaded = 0, revoked = 0, content;
  const elements = Object.fromEntries(['order','previousGood','previousScrap','currentGood','currentScrap','requested','check','reset','export','result'].map(id => [id, {
    value: String(sample[id] ?? ''), get valueAsNumber() { return this.value === '' ? NaN : Number(this.value); },
    addEventListener(type, fn) { this[type] = fn; }, textContent: ''
  }]));
  const context = vm.createContext({
    document:{getElementById:id => elements[id], createElement:() => ({click() { downloaded++; }})},
    Blob:class {constructor(parts) { content = parts.join(''); }},
    URL:{createObjectURL:() => 'blob:local', revokeObjectURL:() => { revoked++; }},
    setTimeout:fn => fn()
  });
  vm.runInContext(fs.readFileSync(__dirname+'/core.js','utf8'), context);
  vm.runInContext(fs.readFileSync(__dirname+'/ui.js','utf8'), context);
  elements.export.click();
  assert.equal(downloaded,1); assert.equal(revoked,1); assert.equal(content,quantityCsv(sample));
  elements.requested.value = '-1'; elements.export.click();
  assert.equal(downloaded,1); assert.match(elements.result.textContent,/ganze Zahlen/);
});
