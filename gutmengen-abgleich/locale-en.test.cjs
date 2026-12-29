const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const locale = require('./locale-en.js');
const report = require('./bericht.js');
const check = require('./pruefung.js');
const stages = require('./arbeitsgaenge.js');
const csv = require('./csv.js');

test('translate review reasons without changing event identifiers or source values', () => {
  const r = {eventId:'=E-1',order:'A',version:1,total:10,good:8,scrap:2,rework:0};
  const data = check.pruefe({machine:[r,r],erp:[{...r,good:10,scrap:0}]});
  const [en] = locale.rows(data);
  assert.equal(en.eventId,'=E-1'); assert.equal(en.status,'Review required');
  assert.deepEqual(en.issues,['Different quantities']);
  assert.equal(data[0].status,'Klärung');
  const exportText = locale.csv(data,report);
  assert.match(exportText,/"Event";"Status";"Review reason"/);
  assert.ok(exportText.includes('"\'=E-1"'));
  assert.ok(exportText.includes('"Review required"'));
  assert.equal(report.summary(data).open,1);
});
test('missing sources and CSV errors are localized', () => {
  const [r] = locale.rows(check.pruefe({machine:[],erp:[
    {eventId:'E',order:'A',version:1,total:1,good:1,scrap:0,rework:0}]}));
  assert.deepEqual(r.issues,['Machine: Source missing']);
  try { csv.parse('wrong'); assert.fail(); }
  catch(e) { assert.equal(locale.translate(e.message),'CSV header does not match the sample'); }
  assert.equal(locale.translate('Falsche Spaltenzahl in Zeile 4'),'Wrong column count on line 4');
});
test('multi-operation balance and invalid input use the existing core', () => {
  const sample = {order:'A',unit:'pieces',start:10,operations:[
    {id:'A',input:10,good:10,scrap:0,open:0},{id:'B',input:6,good:5,scrap:1,open:0}]};
  const result = locale.stages(sample,stages);
  assert.equal(result.finished,5); assert.equal(result.scrap,1); assert.equal(result.inProgress,4);
  assert.throws(() => locale.stages({...sample,start:2},stages),
    e => locale.translate(e.message).includes('operation A'));
  assert.throws(() => locale.stages({...sample,unit:'kg'},stages));
});
test('page has local assets, accessible controls and both reciprocal destinations', () => {
  const html = fs.readFileSync(__dirname + '/en.html','utf8');
  assert.match(html,/<html lang="en">/);
  for (const id of ['input','stages']) assert.ok(html.includes('for="' + id + '"'));
  for (const file of ['pruefung.js','csv.js','bericht.js','arbeitsgaenge.js','locale-en.js','en-ui.js'])
    assert.ok(html.includes('src="' + file + '"'));
  assert.ok(html.includes('reconciling-partial-quantities-between-a-machine-and-an-erp/'));
  assert.ok(html.includes('href="./"'));
});
