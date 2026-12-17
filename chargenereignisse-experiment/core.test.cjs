'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {fixture,unique,compare}=require('./core.cjs');
test('Sequenz ist eindeutig',()=>{const d=fixture('sequential'),r=compare(d.records,d.truth);assert.equal(r.timeScore.recall,1);assert.equal(r.linkScore.recall,1);});
test('Überlappung braucht Referenzen',()=>{const d=fixture('overlap'),r=compare(d.records,d.truth);assert.ok(r.timeScore.precision<1);assert.equal(r.linkScore.recall,1);});
test('Fehlender Eingang bleibt offen',()=>{const d=fixture('overlap');const r=compare(d.records.filter(x=>x.id!=='E2'),d.truth);assert.ok(r.unresolved.length);assert.ok(r.linkScore.recall<1);});
test('Wiederholung zählt einmal',()=>{const d=fixture('overlap');const r=compare([...d.records,{...d.records[0]}],d.truth);assert.equal(r.duplicates,1);assert.equal(r.linkScore.recall,1);});
test('Widerspruch wird abgewiesen',()=>{const d=fixture('overlap');assert.throws(()=>unique([...d.records,{...d.records[0],time:999}]),/Widersprüchliche/);});
test('Ungültige Eingabe wird abgewiesen',()=>assert.throws(()=>unique([{id:'X'}])));
