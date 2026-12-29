const {test}=require('node:test');
const assert=require('node:assert/strict');
const {parse,limit}=require('./pruefchargen-csv.js');
const {check}=require('./pruefuebergabe.js');
const h='source;report;order;lot;operation;drawing;revision;verdict';
const m='machine;P-1;A-1;C-1;O-1;Z-2;1;pass';
const e='erp;P-1;A-1;C-2;O-1;Z-2;1;pass';
test('CSV übernimmt beide Quellen und zeigt Abweichung',()=>{
  assert.equal(check(parse([h,m,e].join('\n')))[0].status,'Klärung');
});
test('BOM, CRLF und abschließender Zeilenumbruch',()=>{
  assert.equal(parse('\uFEFF'+[h,m,e,''].join('\r\n')).machine.length,1);
});
test('Maskierte Trennzeichen und Anführungszeichen bleiben erhalten',()=>{
  const d=parse(h+'\n'+m.replace('C-1','"C;""1"'));
  assert.equal(d.machine[0].lot,'C;"1');
});
test('Fehlerhafte CSV, Kopf und Spalten werden gestoppt',()=>{
  for(const s of ['',h,h+'\n'+m+';extra',h+'\n'+m.replace('C-1','"offen'),
    h+'\n'+m.replace('C-1','"C"x'),h+'\n'+m+'\n\n']) assert.throws(()=>parse(s));
});
test('Quelle, Revision, Ergebnis und Kennungen werden geprüft',()=>{
  for(const s of [m.replace('machine','other'),m.replace(';1;',';01;'),
    m.replace(';1;',';0;'),m.replace('pass','released'),m.replace('C-1',''),
    m.replace('C-1',' C-1')]) assert.throws(()=>parse(h+'\n'+s));
});
test('Grenzen gelten für UTF-8 und Anzahl je Quelle',()=>{
  assert.throws(()=>parse('ä'.repeat(limit)));
  assert.throws(()=>parse(h+'\n'+Array(10001).fill(m).join('\n')));
});
test('Fehlende Gegenquelle und widersprüchliche Revision bleiben offen',()=>{
  assert.equal(check(parse(h+'\n'+m))[0].status,'Klärung');
  assert.equal(check(parse([h,m,m.replace('pass','fail'),e].join('\n')))[0].status,'Klärung');
});
