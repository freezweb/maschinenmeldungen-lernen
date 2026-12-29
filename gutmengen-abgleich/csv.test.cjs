const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {parse} = require('./csv.js');
const {pruefe} = require('./pruefung.js');
const header = 'eventId;order;version;total;good;scrap;rework';
test('Muster ergeben einen Klärungsfall mit einer Wiederholung', () => {
  const read = n => parse(fs.readFileSync(path.join(__dirname,n),'utf8'));
  const [r] = pruefe({machine:read('maschine.csv'),erp:read('erp.csv')});
  assert.equal(r.status,'Klärung');
  assert.equal(r.duplicateReceipts.machine,1);
});
test('BOM, CRLF und zitierte Kennungen', () => {
  const [r] = parse('\uFEFF'+header+'\r\n"E;1";"A""2";1;3;2;1;0\r\n');
  assert.equal(r.eventId,'E;1'); assert.equal(r.order,'A"2'); assert.equal(r.good,2);
});
test('Fehlerhafte Struktur und Zahlen werden abgewiesen', () => {
  for (const body of ['E;A;1;3;2;1','E;A;1;3;2.5;1;0','E;A;1;3;-2;1;0',
    '"E;A;1;3;2;1;0','E"x;A;1;3;2;1;0','E;A;1;3;9007199254740992;1;0'])
    assert.throws(() => parse(header+'\n'+body));
  assert.throws(() => parse('order;eventId\nA;E'));
  assert.throws(() => parse('x'.repeat(1048577)));
});
test('Mengenprüfung bleibt nach Import aktiv', () => {
  const machine = parse(header+'\nE;A;1;3;3;1;0');
  assert.throws(() => pruefe({machine,erp:[]}));
});
