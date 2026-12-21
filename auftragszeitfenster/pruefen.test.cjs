const test=require('node:test'), assert=require('node:assert/strict');
const {check,demo}=require('./pruefen.js');
const copy=()=>JSON.parse(JSON.stringify(demo));
test('verspätete Meldung nutzt Ereigniszeit und zählt Wiederholung einmal',()=>{
 const r=check(copy());assert.equal(r[0].status,'candidate_only');assert.deepEqual(r[0].candidates,['DEMO-A']);assert.equal(r[0].occurrences,2);
});
test('Fenstergrenze gehört nur zum folgenden Auftrag',()=>assert.deepEqual(check(copy())[1].candidates,['DEMO-B']));
test('Überlappung und fehlendes Fenster bleiben offen',()=>{
 const r=check(copy());assert.equal(r[2].status,'ambiguous');assert.equal(r[3].status,'missing');
});
test('Widerspruch stellt ganze Ereignisgruppe zurück, unabhängig von Reihenfolge',()=>{
 const d=copy();d.events[1].quantity=9;assert.equal(check(d)[0].status,'conflict');d.events.reverse();assert.equal(check(d).find(r=>r.event==='DEMO-E1').status,'conflict');
});
test('negative Laufzeit ist Uhrzeitprüfung',()=>{
 const d=copy();d.events[0].received='2026-01-05T08:00:00Z';assert.equal(check(d)[0].status,'clock_review');
});
test('ungültige Daten und unzulässige Zeitdarstellung werden abgewiesen',()=>{
 for(const mutate of [d=>d.events[0].occurred='2026-02-30T00:00:00Z',d=>d.events[0].received='2026-01-05T09:00:00',d=>d.events[0].quantity=-1,d=>d.windows[0].until=d.windows[0].from,d=>d.events[0].source='real']){
 const d=copy();mutate(d);assert.throws(()=>check(d));
 }
});
test('Ereignis-ID gilt nur innerhalb der Quelle',()=>{
 const d=copy();d.events[1].source='DEMO-OTHER';assert.equal(check(d).length,5);
});
