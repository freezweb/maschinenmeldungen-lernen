const test=require('node:test');
const assert=require('node:assert/strict');
const {check,example}=require('./pruefung.js');
test('Grenzstände teilen den Zähler auf beide Aufträge auf',()=>assert.deepEqual(check(example('normal')).map(x=>x.stueck),[12,8]));
test('Fehlender Grenzwert wird nicht geschätzt',()=>assert.deepEqual(check(example('missing')).map(x=>x.stueck),[null,null]));
test('Widerspruch an der Grenze betrifft beide Aufträge',()=>assert.deepEqual(check(example('conflict')).map(x=>x.status),['Klärfall','Klärfall']));
test('Fallender Zähler bleibt offen',()=>assert.deepEqual(check(example('reset')).map(x=>x.stueck),[12,null]));
test('Identische Wiederholung ist kein zusätzlicher Zählerstand',()=>{const x=example();x.readings.push({...x.readings[1]});assert.deepEqual(check(x).map(y=>y.stueck),[12,8]);});
test('Überlappende Aufträge werden abgewiesen',()=>{const x=example();x.orders[1].from=x.orders[0].from;assert.throws(()=>check(x),/überschneiden/);});
test('Ungültige Werte werden abgewiesen',()=>{const x=example();x.readings[0].count=-1;assert.throws(()=>check(x));x.readings[0].count=1;x.orders[0].from='morgen';assert.throws(()=>check(x));});
test('Zwischenzeitlicher Reset bleibt offen',()=>{const x=example();x.readings.push({at:'2026-12-20T08:30:00.000Z',count:90});assert.equal(check(x)[0].stueck,null);});

test('Eigene JSON-Daten werden geprüft',()=>assert.deepEqual(require('./pruefung.js').parseInput(JSON.stringify(example('normal'))),example('normal')));
test('Fehlerhafte Eingaben liefern keine Schätzung',()=>{
  const {parseInput}=require('./pruefung.js');
  for (const x of ['{','null','{}','{"orders":[],"readings":[]}', 'x'.repeat(200001)]) assert.throws(()=>parseInput(x));
  const d=example('normal');d.orders[1].id=d.orders[0].id;
  assert.throws(()=>parseInput(JSON.stringify(d)),/eindeutig/);
});
