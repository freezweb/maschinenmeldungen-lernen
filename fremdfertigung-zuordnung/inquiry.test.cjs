'use strict'
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
test('all guides point to the exact public inquiry source',()=>{
  const expected='https://anesda-nord.de/projektanfrage?thema=software&beispiel=beide&utm_source=fremdfertigung-lernhilfe&utm_medium=lernwerkzeug&utm_campaign=fremdfertigung-chargenspur'
  for(const name of ['template.html','index.html','README.md','README.en.md']) {
    const text=fs.readFileSync(path.join(__dirname,name),'utf8').replace(/&amp;/g,'&')
    assert.equal(text.split(expected).length-1,1,name)
  }
})
