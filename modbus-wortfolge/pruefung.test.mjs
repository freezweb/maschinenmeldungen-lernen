import test from 'node:test';
import assert from 'node:assert/strict';
import {dekodiere,pruefe} from './pruefung.mjs';
const p = {wort1:'41a0',wort2:'41a8',ref:20.032};
test('bekannte IEEE-754-Reihenfolgen', () => {
  const v=dekodiere('3f80','0000');
  assert.equal(v.ABCD,1);
  assert.equal(dekodiere('0000','803f').DCBA,1);
  assert.equal(dekodiere('803f','0000').BADC,1);
  assert.equal(dekodiere('0000','3f80').CDAB,1);
});
test('plausible Einzelprobe bleibt mehrdeutig', () => {
  assert.deepEqual(pruefe([p],1.1).treffer,['ABCD','CDAB']);
});
test('zweite unabhängige Probe trennt Kandidaten', () => {
  assert.deepEqual(pruefe([p,{wort1:'4120',wort2:'0000',ref:10}],1.1).treffer,['ABCD']);
});
test('widersprüchliche Referenzen ergeben keinen Treffer', () => {
  assert.deepEqual(pruefe([p,{wort1:'4120',wort2:'0000',ref:100}],1.1).treffer,[]);
});
test('exakte Grenze eingeschlossen', () => {
  assert.ok(pruefe([{wort1:'3f80',wort2:'0000',ref:2}],1).treffer.includes('ABCD'));
});
test('ungültige Register, Toleranz und Referenz werden abgewiesen', () => {
  for (const w of ['123','10000','zzzz','-001']) assert.throws(()=>dekodiere(w,'0000'),RangeError);
  for (const t of [-1,NaN,Infinity]) assert.throws(()=>pruefe([p],t),RangeError);
  assert.throws(()=>pruefe([{...p,ref:NaN}],1),RangeError);
  assert.throws(()=>pruefe([],1),RangeError);
});
test('NaN-Dekodierung ist kein Treffer', () => {
  assert.ok(!pruefe([{wort1:'7fc0',wort2:'0000',ref:1}],0).treffer.includes('ABCD'));
});
