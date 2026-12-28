const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {buildBrief, inquiryUrl} = require('./brief.en.js');
const valid = {process:'Shift list', outcome:'Open quantity', flow:['from','to','batch'], acceptance:'No double count'};

test('English summary includes all selected flows and acceptance', () => {
  const result = buildBrief(valid);
  for (const text of ['Shift list','Open quantity','Capture data from production','Send orders','material batches','No double count','To be clarified']) assert.ok(result.includes(text));
});
test('requires meaningful workflow, outcome, acceptance and a known flow', () => {
  for (const override of [{process:' '},{outcome:''},{acceptance:''},{flow:[]},{flow:['unknown']}]) {
    assert.throws(() => buildBrief({...valid,...override}));
  }
});
test('flows are ordered and deduplicated', () => {
  const result = buildBrief({...valid,flow:['batch','from','from']});
  assert.equal((result.match(/Capture data from production/g)||[]).length,1);
  assert.ok(result.indexOf('Capture data') < result.indexOf('Associate material'));
});
test('inquiry uses fixed English route and category without worksheet data', () => {
  for (const [flows, example] of [[['batch'],'charge'],[['from','batch'],'beide'],[['to'],'produktion'],[['other'],null]]) {
    const url = new URL(inquiryUrl(flows));
    assert.equal(url.origin,'https://anesda-nord.de');
    assert.equal(url.pathname,'/projektanfrage');
    assert.equal(url.searchParams.get('lang'),'en');
    assert.equal(url.searchParams.get('thema'),'software');
    assert.equal(url.searchParams.get('beispiel'),example);
    assert.equal(url.searchParams.get('utm_campaign'),'produktionssoftware-projektstart');
    assert.deepEqual([...url.searchParams.keys()].filter(k => !['lang','thema','beispiel','utm_source','utm_medium','utm_campaign'].includes(k)),[]);
  }
});
test('page uses local script, has no form submission target, and links to German', () => {
  const html = fs.readFileSync(__dirname + '/index.en.html','utf8');
  assert.match(html, /lang="en"/);
  assert.match(html, /src="brief\.en\.js"/);
  assert.match(html, /href="index\.html"/);
  assert.doesNotMatch(html, /<form[^>]+action=/i);
});
