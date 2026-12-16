'use strict';
const fs=require('node:fs');
const path=require('node:path');
const {evaluate}=require('./core.cjs');
try {
  const file=process.argv[2] || path.join(__dirname,'demo.json');
  console.log(JSON.stringify(evaluate(JSON.parse(fs.readFileSync(file,'utf8'))),null,2));
} catch (error) {
  console.error(error.message);
  process.exitCode=1;
}
