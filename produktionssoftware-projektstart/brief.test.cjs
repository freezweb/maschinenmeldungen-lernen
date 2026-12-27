const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {buildBrief, inquiryUrl} = require('./brief.js');
const valid = {process:'Schichtliste', outcome:'Offene Menge', flow:['from','to','batch'], acceptance:'Keine Doppelzählung'};

test('all directions and acceptance appear', () => {
  const text = buildBrief(valid);
  for (const s of ['Schichtliste','Offene Menge','Daten aus der Fertigung','in die Fertigung','Materialchargen','Keine Doppelzählung']) assert.ok(text.includes(s));
});
test('optional fields remain explicitly open', () => assert.match(buildBrief(valid), /Noch zu klären/));
test('rejects missing process', () => assert.throws(() => buildBrief({...valid,process:'  '})));
test('rejects missing outcome', () => assert.throws(() => buildBrief({...valid,outcome:''})));
test('rejects missing acceptance', () => assert.throws(() => buildBrief({...valid,acceptance:''})));
test('rejects missing and unknown directions', () => assert.throws(() => buildBrief({...valid,flow:['unknown']})));
test('orders and removes duplicate direction labels', () => {
  const text = buildBrief({...valid,flow:['batch','from','from']});
  assert.equal((text.match(/Daten aus der Fertigung erfassen/g)||[]).length, 1);
  assert.ok(text.indexOf('Daten aus der Fertigung') < text.indexOf('Materialchargen'));
});
test('inquiry links select a relevant example', () => {
  for (const [flows, expected] of [[['batch'],'charge'],[['from','batch'],'beide'],[['to'],'produktion']]) {
    const url = new URL(inquiryUrl(flows));
    assert.equal(url.searchParams.get('thema'),'software');
    assert.equal(url.searchParams.get('beispiel'),expected);
  }
});
test('inquiry link contains only fixed attribution parameters', () => {
  const url = new URL(inquiryUrl(['batch']));
  assert.deepEqual([...url.searchParams.keys()], ['thema','beispiel','utm_source','utm_medium','utm_campaign']);
});
test('page uses local script and no submitting form action', () => {
  const html = fs.readFileSync(__dirname + '/index.html','utf8');
  assert.match(html, /src="brief\.js"/);
  assert.match(html, /<form id="brief-form">/);
  assert.doesNotMatch(html, /<form[^>]+action=/i);
});

test('other-only inquiry does not claim a production or batch category', () => {
  for (const flows of [['other'], [], ['unknown']]) {
    const url = new URL(inquiryUrl(flows));
    assert.equal(url.searchParams.get('thema'), 'software');
    assert.equal(url.searchParams.has('beispiel'), false);
    assert.deepEqual([...url.searchParams.keys()], ['thema','utm_source','utm_medium','utm_campaign']);
  }
});
