'use strict';
const fs=require('node:fs'),path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,p),'utf8').replace(/\r\n/g,'\n');
const dispatch=read('../fertigungsauftrag-uebergabe/core.cjs');
let core=read('core.cjs');
const dependency="require('../fertigungsauftrag-uebergabe/core.cjs')";
if(core.split(dependency).length!==2 || !core.includes('module.exports={evaluate};')) throw Error('Quellbindung fehlt.');
core=core.replace(dependency,'globalThis.FertigungsUebergabe')
  .replace('module.exports={evaluate};','globalThis.Auftragskreis={evaluate};');
const demo=JSON.stringify(JSON.parse(read('demo.json'))).replace(/</g,'\\u003c');
const parts={'/*__DISPATCH__*/':dispatch,'/*__CORE__*/':core,'/*__DEMO__*/':demo};
if(/<\/script/i.test(dispatch+core)) throw Error('Unsicherer Skriptinhalt.');
let html=read('page.template.html');
for(const [marker,value] of Object.entries(parts)){
  if(html.split(marker).length!==2) throw Error('Vorlagenmarker fehlt oder ist doppelt.');
  html=html.replace(marker,()=>value);
}
const target=path.join(__dirname,'index.html');
if(process.argv.includes('--check')){
  if(read('index.html')!==html) throw Error('Browserdatei stimmt nicht mit Quellen überein.');
}else fs.writeFileSync(target,html,'utf8');
