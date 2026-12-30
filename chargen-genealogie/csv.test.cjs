const {test}=require('node:test');
const assert=require('node:assert/strict');
const {parseBatchCsv}=require('./csv.js');
const {trace}=require('./model.js');
const h='von;nach;menge;einheit;status;beleg\n';
test('CSV verarbeitet BOM, CRLF und Dezimalkomma',()=>{
  assert.equal(parseBatchCsv('\ufeff'+h.replace(/\n/g,'\r\n')+'A;B;1,25;kg;belegt;B-1')[0].qty,1.25);
});
test('Zitat und Semikolon im Beleg bleiben erhalten',()=>{
  assert.equal(parseBatchCsv(h+'A;B;2;kg;belegt;"Beleg; ""1"""')[0].ref,'Beleg; "1"');
});
test('Belegte Kette und offene Verbindung werden getrennt',()=>{
  const e=parseBatchCsv(h+'A;B;2;kg;belegt;X\nB;C;1;kg;belegt;Y\nD;C;;kg;offen;');
  const r=trace('C','zurueck',e);
  assert.deepEqual(r.nodes,['C','B','A']);assert.equal(r.unresolved.length,1);
});
test('Zyklen, Duplikate und Selbstbezug werden abgelehnt',()=>{
  for(const rows of ['A;B;1;kg;belegt;X\nB;A;1;kg;belegt;Y',
    'A;B;1;kg;belegt;X\nA;B;2;kg;belegt;Y','A;A;1;kg;belegt;X'])
    assert.throws(()=>parseBatchCsv(h+rows));
});
test('Beleg, Menge, Einheit und Status sind erforderlich',()=>{
  for(const row of ['A;B;1;kg;belegt;','A;B;;kg;belegt;X','A;B;-1;kg;belegt;X',
    'A;B;0;kg;belegt;X','A;B;1;ppm;belegt;X','A;B;1;kg;ja;X'])
    assert.throws(()=>parseBatchCsv(h+row));
});
test('Fehlerhafte Formate und übergroße Eingaben werden verworfen',()=>{
  for(const s of ['x','x'.repeat(262145),'ä'.repeat(140000),h+'A;B;1;kg;belegt;"X',h+'A;B;1;kg;belegt;"X"z'])
    assert.throws(()=>parseBatchCsv(s));
});
test('Offene Beziehungen werden niemals als belegter Weg verfolgt',()=>{
  const e=parseBatchCsv(h+'A;B;;kg;offen;\nB;C;1;kg;belegt;X');
  assert.deepEqual(trace('C','zurueck',e).nodes,['C','B']);
});
test('Das ursprüngliche Beispiel bleibt verfügbar',()=>{
  assert.deepEqual(trace('L-01','zurueck').nodes,['L-01','F-01','B-01','H-01','M-01','R-01']);
});
test('Lokale CSV-Bedienung übernimmt und verwirft ungültige Daten',()=>{
  const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
  class Element {
    constructor(){this.value='';this.children=[];this.handlers={};this.textContent='';}
    addEventListener(n,f){this.handlers[n]=f;}
    replaceChildren(...c){this.children=c;if(c[0]&&c[0].value)this.value=c[0].value;}
    append(c){this.children.push(c);}
  }
  const ids=Object.fromEntries(['start','direction','csv-file','csv-text','csv-message','csv-apply',
    'csv-reset','result','rows'].map(id=>[id,new Element()]));
  ids.start.value='L-01';ids.direction.value='zurueck';
  const context=vm.createContext({TextEncoder,document:{getElementById:id=>ids[id],createElement:()=>new Element()}});
  for(const name of ['csv.js','mengen.js','model.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,name),'utf8'),context);
  ids['csv-text'].value=h+'A;B;1;kg;belegt;X';
  ids['csv-apply'].handlers.click();assert.match(ids['csv-message'].textContent,/lokal übernommen/);
  ids.start.value='B';ids.start.handlers.change();assert.match(ids.result.textContent,/B, A/);
  ids['csv-text'].value='invalid';ids['csv-apply'].handlers.click();
  assert.match(ids['csv-message'].textContent,/Bisherige Daten bleiben aktiv/);
  ids['csv-reset'].handlers.click();assert.match(ids['csv-message'].textContent,/wiederhergestellt/);
});

const {compareDocumentedQuantities: compare}=require('./mengen.js');
test('Teilmengen und Überschreitung werden exakt verglichen',()=>{
  const c=compare(parseBatchCsv(h+'A;B;0,3;kg;belegt;X\nB;C;0,1;kg;belegt;Y\nB;D;0,2;kg;belegt;Z'));
  assert.deepEqual(c,[{node:'B',status:'equal',quantity:'0',unit:'kg'}]);
  const over=compare(parseBatchCsv(h+'A;B;1;kg;belegt;X\nB;C;1,000001;kg;belegt;Y'));
  assert.equal(over[0].status,'exceeds');assert.equal(over[0].quantity,'0.000001');
});
test('Offene Beziehungen und gemischte Einheiten bleiben ungeklärt',()=>{
  const c=compare(parseBatchCsv(h+'A;B;5;kg;belegt;X\nB;C;2;kg;belegt;Y\nB;D;;kg;offen;'));
  assert.equal(c[0].status,'remaining');assert.equal(c[0].quantity,'3');
  const mixed=compare(parseBatchCsv(h+'A;B;5;kg;belegt;X\nB;C;2;Stück;belegt;Y'));
  assert.deepEqual(mixed,[{node:'B',status:'mixed'}]);
});
