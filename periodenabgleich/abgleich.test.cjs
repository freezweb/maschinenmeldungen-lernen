const test = require('node:test');
const assert = require('node:assert/strict');
const { reconcile } = require('./abgleich.cjs');
const example = require('./beispiel.json');
const row = {event:'DEMO-E1',order:'DEMO-A1',lot:'DEMO-L1',period:'DEMO-P1',unit:'DEMO-STK',revision:1,quantity:8};
const run = (fertigung, erp) => reconcile({kind:'HYPOTHETISCH',fertigung,erp});
test('Beispiel zeigt vier unterschiedliche Ergebnisse', () => {
  assert.deepEqual(reconcile(example).map(x => x.status),
    ['Gleich','Nur Fertigung','Stand oder Zuordnung klaeren','Nur ERP']);
});
test('Reihenfolge und identische Wiederholung sind unerheblich', () => {
  const r2 = {...row,revision:2,quantity:7};
  assert.equal(run([r2,row,r2],[row,r2])[0].status,'Gleich');
});
test('Widersprüchliche Revision bleibt auch nach Korrektur offen', () => {
  assert.equal(run([row,{...row,quantity:9},{...row,revision:2}], [row])[0].status,'Verlauf klaeren');
});
test('Fehlende erste oder mittlere Revision bleibt offen', () => {
  assert.equal(run([{...row,revision:2}], [])[0].status,'Verlauf klaeren');
  assert.equal(run([row,{...row,revision:3}], [row])[0].status,'Verlauf klaeren');
});
test('Einheit, Charge und Periode sind Teil der Zuordnung', () => {
  for (const [k,v] of [['unit','DEMO-KG'],['lot','DEMO-L2'],['period','DEMO-P2']])
    assert.equal(run([row],[{...row,[k]:v}])[0].status,'Stand oder Zuordnung klaeren');
});
test('Keine ungekennzeichneten oder ungültigen Daten', () => {
  assert.throws(() => reconcile({fertigung:[],erp:[]}));
  for (const bad of [{...row,quantity:-1},{...row,revision:0},{...row,quantity:1.5},
    {...row,event:'REAL'}, {...row,extra:1}]) assert.throws(() => run([bad],[]));
});
test('Leere Listen liefern keine erfundenen Ereignisse', () => {
  assert.deepEqual(run([],[]),[]);
});
