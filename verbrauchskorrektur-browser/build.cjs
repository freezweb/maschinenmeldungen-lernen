'use strict';
const fs=require('node:fs'),path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,p),'utf8').replace(/\r\n/g,'\n');
const extract=(s,start,end)=>{const a=s.indexOf(start),b=s.indexOf(end,a);if(a<0||b<0)throw Error('Quellgrenze fehlt');return s.slice(a,b).trim();};
const check=extract(read('../fremdfertigung-verbrauch/pruefen.cjs'),'function check(input) {','\nif (require.main');
const correct=extract(read('../verbrauchskorrektur/pruefung.cjs'),'function pruefe(input) {','\nif (require.main');
const demo=JSON.parse(read('../verbrauchskorrektur/demo.json'));
const core=check+'\n'+correct;
const ui=read('ui.js');
const template=read('template.html');
const html=template.replace('/* CORE */',()=>core).replace('/* DEMO */',()=>JSON.stringify(demo).replace(/</g,'\\u003c')).replace('/* UI */',()=>ui);
if(/<\/script/i.test(core+ui))throw Error('Ungültiger Skripttext');
const file=path.join(__dirname,'index.html');
if(process.argv.includes('--check')){if(fs.readFileSync(file,'utf8')!==html)throw Error('Browserdatei weicht ab');}
else fs.writeFileSync(file,html);
