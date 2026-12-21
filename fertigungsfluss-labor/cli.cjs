'use strict';
const fs=require('node:fs');
try {
  const file=process.argv[2];
  if(!file || !fs.statSync(file).isFile() || fs.statSync(file).size>2097152)throw Error();
  const input=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(fs.readFileSync(file)));
  console.log(JSON.stringify(require('./fluss.js').evaluate(input),null,2));
} catch(e) {
  console.error('Eingabe nicht lesbar oder ungültig. Erwartet wird eine JSON-Datei bis 2 MiB.');
  process.exitCode=2;
}
