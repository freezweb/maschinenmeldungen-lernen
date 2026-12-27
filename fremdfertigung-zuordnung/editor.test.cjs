'use strict'
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
test('editor validates locally, blocks stale export and restores the example',()=>{
  const html=fs.readFileSync(require.resolve('./index.html'),'utf8')
  const script=html.match(/<script>([\s\S]*?)<\/script>/)[1]
  class Element {
    constructor(){this.children=[];this.events={};this.value='';this.textContent='';this.disabled=false}
    append(child){this.children.push(child)}
    replaceChildren(){this.children=[]}
    addEventListener(name,fn){this.events[name]=fn}
  }
  const ids=['lot','direction','known','possible','warnings','summary','target','path','export','editor','editor-status','apply-editor','reset-editor']
  const el=Object.fromEntries(ids.map(id=>[id,new Element()]))
  el.direction.value='rueckwaerts'
  vm.runInNewContext(script,{document:{getElementById:id=>el[id],createElement:()=>new Element()}})
  const original=el.editor.value
  el.editor.value='{';el.editor.events.input()
  assert.equal(el.export.disabled,true);assert.equal(el.known.children.length,0)
  el['apply-editor'].events.click();assert.equal(el.export.disabled,true)
  assert.match(el['editor-status'].textContent,/Nicht übernommen/)
  const candidate=JSON.parse(original);candidate.steps=[]
  el.editor.value=JSON.stringify(candidate);el['apply-editor'].events.click()
  assert.equal(el.export.disabled,false);assert.match(el['editor-status'].textContent,/lokal übernommen/)
  el['reset-editor'].events.click();assert.equal(el.export.disabled,false)
  assert.deepEqual(JSON.parse(el.editor.value),JSON.parse(original))
})
