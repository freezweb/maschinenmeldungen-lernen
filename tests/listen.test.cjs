const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const html=fs.readFileSync(path.join(__dirname,'../listen-abgleich.html'),'utf8'),context={module:{exports:{}}};
vm.runInNewContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],context,{timeout:1000});
const {orders,dispatches,assessLists}=context.module.exports;
const counts=rows=>[rows.filter(r=>r.status==='EINDEUTIG').length,rows.filter(r=>r.status==='KLÄREN').length];
test('all six rows retained with ambiguous, unknown, missing and invalid rows held',()=>{
 const rows=assessLists(orders,dispatches);assert.deepEqual(counts(rows),[2,4]);assert.equal(rows.length,6);
 assert.match(rows[2].reason,/2 Aufträge/);assert.match(rows[3].reason,/Kein Auftrag/);assert.match(rows[4].reason,/fehlt/);assert.match(rows[5].reason,/Stückzahl/);
});
test('documented correction changes exactly one decision',()=>{
 const changed=dispatches.map(r=>({...r,key:r.id==='V-04'?'A-0104':r.key})),before=assessLists(orders,dispatches),after=assessLists(orders,changed);
 assert.deepEqual(counts(after),[3,3]);before.forEach((row,i)=>{if(i!==3)assert.deepEqual(row,after[i]);});
});
test('source order does not decide ambiguous identifiers',()=>assert.deepEqual(assessLists([...orders].reverse(),dispatches),assessLists(orders,dispatches)));
test('identifier strings preserve zeros and case; only edge whitespace is removed',()=>{
 const rows=assessLists([{key:' 001 ',quantity:'4'}],[{id:'a',key:'001',quantity:'1'},{id:'b',key:'1',quantity:'1'},{id:'c',key:1,quantity:'1'}]);assert.deepEqual(counts(rows),[1,2]);
 assert.equal(assessLists([{key:'Ab',quantity:'4'}],[{id:'case',key:'ab',quantity:'1'}])[0].status,'KLÄREN');
});
test('invalid, unsafe, zero, fractional and excessive quantities remain held',()=>{
 for(const quantity of ['','0','-1','1.5','1e2','vier','9007199254740992','5',null,4])assert.equal(assessLists([{key:'A',quantity:'4'}],[{id:'bad',key:'A',quantity}])[0].status,'KLÄREN',String(quantity));
 assert.equal(assessLists([{key:'A',quantity:'vier'}],[{id:'bad-order',key:'A',quantity:'1'}])[0].status,'KLÄREN');
});
test('standalone file has no external assets, network calls, upload or storage',()=>{
 assert.equal((html.match(/<script>/g)||[]).length,1);assert.ok(!/<(?:script|iframe)\b[^>]*\bsrc=|<link\b[^>]*\bhref=/.test(html));
 assert.ok(!/\b(fetch|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|indexedDB)\b/.test(html));assert.ok(!/innerHTML|type="file"|<form\b/.test(html));
});
