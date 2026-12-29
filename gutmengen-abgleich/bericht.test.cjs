const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const report = require('./bericht.js');

const row = {eventId:'E-1',status:'Klärung',issues:['Mengen verschieden'],
  machine:{order:'A-1',version:1,total:60,good:58,scrap:2,rework:0},
  erp:{order:'A-1',version:1,total:60,good:60,scrap:0,rework:0}};

test('Zusammenfassung und vollständige Vergleichswerte', () => {
  assert.deepEqual(report.summary([row,{...row,status:'Übereinstimmend'}]), {total:2,open:1,matching:1});
  assert.equal(report.values(row).length, report.columns.length);
  assert.deepEqual(report.values(row).slice(3,9), ['A-1',1,60,58,2,0]);
  assert.deepEqual(report.values({...row,erp:null}).slice(9), Array(6).fill(''));
});
test('CSV schützt Text vor Formeln und erhält Trennzeichen und Anführungszeichen', () => {
  const csv = report.csv([{...row,eventId:' =1+1',machine:{...row.machine,order:'A;"B"'}}]);
  assert.ok(csv.startsWith('\ufeff"Meldung";'));
  assert.ok(csv.includes('"\' =1+1"'));
  assert.ok(csv.includes('"A;""B"""'));
  assert.ok(csv.endsWith('\r\n'));
  for (const prefix of ['=','+','-','@','\t','\n']) {
    assert.ok(report.csv([{...row,eventId:prefix+'x'}]).includes('"'+"'"+prefix+'x"'));
  }
});
test('Fehlende Ergebnisliste wird zurückgewiesen', () => assert.throws(() => report.csv(null)));
test('UI zeigt Text sicher, löscht alte Ergebnisse und sperrt Export ohne Daten', () => {
  function element() { return {hidden:false,disabled:false,children:[],textContent:'',
    appendChild(c){this.children.push(c)},replaceChildren(){this.children=[]}}; }
  const ids = Object.fromEntries(['bericht','bericht-info','bericht-body','bericht-download'].map(k=>[k,element()]));
  const document = {getElementById:k=>ids[k],createElement:()=>element(),createDocumentFragment:()=>element()};
  const window = {};
  vm.runInNewContext(fs.readFileSync(require.resolve('./bericht-ui.js'),'utf8'),
    {document,window,GutmengenBericht:report});
  assert.equal(ids.bericht.hidden,true);
  window.GutmengenBerichtUI.show([{...row,eventId:'<script>'}]);
  assert.equal(ids.bericht.hidden,false);
  assert.equal(ids['bericht-download'].disabled,false);
  assert.equal(ids['bericht-body'].children[0].children[0].children[0].textContent,'<script>');
  window.GutmengenBerichtUI.clear();
  assert.equal(ids.bericht.hidden,true);
  assert.equal(ids['bericht-download'].disabled,true);
});
