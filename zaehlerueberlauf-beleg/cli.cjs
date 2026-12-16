'use strict';
const fs = require('node:fs');
const {pruefen} = require('./pruefung.cjs');
try {
  if (process.argv.length !== 3) throw Error();
  const fd = fs.openSync(process.argv[2], 'r');
  let bytes;
  try {
    const stat = fs.fstatSync(fd);
    if (!stat.isFile() || stat.size > 128 * 1024) throw Error();
    const buffer = Buffer.alloc(128 * 1024 + 1);
    let n = 0, count;
    while (n < buffer.length && (count = fs.readSync(fd, buffer, n, buffer.length - n, null))) n += count;
    if (n > 128 * 1024) throw Error();
    bytes = buffer.subarray(0, n);
  } finally { fs.closeSync(fd); }
  const input = JSON.parse(new TextDecoder('utf-8', {fatal:true}).decode(bytes));
  console.log(JSON.stringify({hinweis:'Nur hypothetische Lernprüfung, keine Buchung.', ergebnis:pruefen(input)}, null, 2));
} catch {
  console.error('Ungültige Lernbeispieleingabe. Aufruf: node cli.cjs demo.json');
  process.exitCode = 2;
}
