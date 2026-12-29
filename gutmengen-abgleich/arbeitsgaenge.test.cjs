const test = require('node:test');
const assert = require('node:assert/strict');
const {pruefe} = require('./arbeitsgaenge.js');
const sample = () => ({auftrag:'A-1',einheit:'Stück',start:10,schritte:[
  {id:'A',eingang:10,gut:10,ausschuss:0,offen:0},
  {id:'B',eingang:10,gut:8,ausschuss:2,offen:0}
]});
test('Fertigteile werden nur am letzten Arbeitsgang gezählt', () => {
  const r=pruefe(sample());
  assert.equal(r.fertigGemeldet,8); assert.equal(r.ausschuss,2); assert.equal(r.zwischen,0);
});
test('Teilübergabe und offene Bearbeitung bleiben im Zwischenbestand', () => {
  const s=sample(); s.schritte[1]={id:'B',eingang:6,gut:4,ausschuss:1,offen:1};
  const r=pruefe(s); assert.equal(r.fertigGemeldet,4); assert.equal(r.zwischen,5); assert.equal(r.ausschuss,1);
});
test('Nicht verfügbare Mengen und offene Bilanzen werden abgewiesen', () => {
  const a=sample(); a.schritte[1].eingang=11; a.schritte[1].gut=9;
  assert.throws(()=>pruefe(a));
  const b=sample(); b.schritte[1].offen=1; assert.throws(()=>pruefe(b));
});
test('Doppelte Schritte, falsche Einheiten und negative Werte stoppen', () => {
  for (const change of [s=>s.schritte[1].id='A',s=>s.einheit='kg',s=>s.start=-1,
      s=>s.schritte[0].gut=NaN]) {
    const s=sample(); change(s); assert.throws(()=>pruefe(s));
  }
});
test('Bedienung bleibt lokal und meldet ungültige Eingaben', () => {
  const fs=require('node:fs'), vm=require('node:vm');
  const el=Object.fromEntries(['stufen-input','stufen-result','stufen-run','stufen-reset'].map(k=>[k,{}]));
  vm.runInNewContext(fs.readFileSync(require.resolve('./arbeitsgaenge-ui.js'),'utf8'),
    {Arbeitsgaenge:{pruefe},document:{getElementById:k=>el[k]}});
  assert.equal(JSON.parse(el['stufen-result'].textContent).fertigGemeldet,8);
  el['stufen-input'].value='{'; el['stufen-run'].onclick();
  assert.match(el['stufen-result'].textContent,/Prüfung gestoppt/);
  el['stufen-reset'].onclick();
  assert.equal(JSON.parse(el['stufen-result'].textContent).zwischen,0);
});
