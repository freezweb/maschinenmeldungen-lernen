'use strict';
const fs=require('node:fs'), path=require('node:path');
const read=n=>fs.readFileSync(path.join(__dirname,n),'utf8').replace(/\r\n/g,'\n');
const source=read('pruefung.cjs').split('module.exports =')[0].replace("const fs = require('node:fs');\n",'');
if (/require\(|<\/script/i.test(source)) throw Error('Unsicherer Inline-Code.');
const sample=JSON.stringify(JSON.parse(read('demo.json')),null,2).replace(/</g,'\\u003c');
const html=read('browser-template.html').replace('/* SOURCE */',()=>source).replace('/* SAMPLE */',()=>sample);
const target=path.join(__dirname,'index.html');
if(process.argv.includes('--check')) {
  if(read('index.html')!==html) throw Error('Browserdatei weicht ab.');
} else fs.writeFileSync(target,html);
