'use strict';
const fs=require('node:fs'),path=require('node:path');
const read=n=>fs.readFileSync(path.join(__dirname,n),'utf8');
const core=read('core.cjs').split("if (typeof module !== 'undefined')")[0];
const html=read('template.html').replace('__CORE__',()=>core).replace('__DEMO__',()=>JSON.stringify(JSON.parse(read('demo.json'))).replaceAll('<','\\u003c'));
fs.writeFileSync(path.join(__dirname,'index.html'),html);
