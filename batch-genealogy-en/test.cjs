const {test}=require('node:test');
const assert=require('node:assert/strict');
const {trace}=require('./model.js');
test('Lieferung rückwärts enthält nur belegte Vorläufer',()=>{
  assert.deepEqual(trace('L-01','zurueck').nodes,['L-01','F-01','B-01','H-01','M-01','R-01']);
});
test('Geschwisterlos wird nicht zugerechnet',()=>{
  assert.equal(trace('L-01','zurueck').nodes.includes('H-02'),false);
});
test('Rohmaterial verzweigt vorwärts',()=>{
  assert.equal(trace('R-01','vor').nodes.includes('H-02'),true);
});
test('Offene Beziehung bleibt sichtbar und stoppt die Verfolgung',()=>{
  const r=trace('F-02','zurueck');
  assert.equal(r.unresolved.length,1);
  assert.equal(r.nodes.includes('H-01'),false);
});
test('Ungültige Eingaben werden verworfen',()=>assert.throws(()=>trace('X','vor')));
test('Richtung wird geprüft',()=>assert.throws(()=>trace('R-01','x')));
