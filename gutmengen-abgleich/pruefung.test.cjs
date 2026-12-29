const test = require('node:test');
const assert = require('node:assert/strict');
const {pruefe} = require('./pruefung.js');
const r = (o={}) => ({eventId:'E-1',order:'A-1',version:1,total:60,good:58,scrap:2,rework:0,...o});
test('gleiche Meldung und Wiederholung', () => {
  const [x] = pruefe({machine:[r(),r()],erp:[r()]});
  assert.equal(x.status,'Übereinstimmend'); assert.equal(x.duplicateReceipts.machine,1);
});
test('abweichende Gutmenge bleibt offen', () => {
  const [x] = pruefe({machine:[r()],erp:[r({good:60,scrap:0})]});
  assert.equal(x.status,'Klärung'); assert.deepEqual(x.issues,['Mengen verschieden']);
});
test('fehlende Quelle und verschiedene Aufträge', () => {
  assert.equal(pruefe({machine:[r()],erp:[]})[0].status,'Klärung');
  assert.equal(pruefe({machine:[r()],erp:[r({order:'A-2'})]})[0].status,'Klärung');
});
test('Versionsstand und Lücken werden geprüft', () => {
  assert.equal(pruefe({machine:[r(),r({version:2})],erp:[r()]})[0].status,'Klärung');
  assert.equal(pruefe({machine:[r({version:2})],erp:[r()]})[0].status,'Klärung');
  assert.equal(pruefe({machine:[r({version:2}),r()],erp:[r(),r({version:2})]})[0].status,'Übereinstimmend');
});
test('widersprüchliche gleiche Version und Auftragswechsel', () => {
  assert.equal(pruefe({machine:[r(),r({good:60,scrap:0})],erp:[r()]})[0].status,'Klärung');
  assert.equal(pruefe({machine:[r(),r({version:2,order:'A-2'})],erp:[r()]})[0].status,'Klärung');
});
test('ungültige Mengen und Kennungen stoppen', () => {
  for (const x of [r({good:-1}),r({total:61}),r({version:0}),r({eventId:''}),r({good:1.5})])
    assert.throws(() => pruefe({machine:[x],erp:[]}));
  assert.deepEqual(pruefe({machine:[],erp:[]}),[]);
});
