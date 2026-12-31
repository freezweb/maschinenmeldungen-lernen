const test=require('node:test');const assert=require('node:assert/strict');
const fs=require('node:fs');const path=require('node:path');
const {edges}=require('./model.js');const {parseBatchCsv}=require('./csv.js');
test('Standardbeispiel entspricht CSV einschließlich Einheiten und Referenzen',()=>{
 const csv=fs.readFileSync(path.join(__dirname,'example.csv'),'utf8');
 assert.deepEqual(edges,parseBatchCsv(csv));
});
test('Unvollständige Zeilen melden verständlichen Fehler',()=>{
 assert.throws(()=>parseBatchCsv('von;nach;menge;einheit;status;referenz\nA;B'),/Sechs Spalten/);
});
