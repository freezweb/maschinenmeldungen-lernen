const fs=require('node:fs');
const {evaluate}=require('./core.cjs');
try {
  if (!process.argv[2]) throw Error('Aufruf: node pruefen.cjs demo.json');
  const result=evaluate(JSON.parse(fs.readFileSync(process.argv[2],'utf8')));
  console.log(JSON.stringify(result,null,2));
} catch(e) { console.error(e.message); process.exitCode=1; }
