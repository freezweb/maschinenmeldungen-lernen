'use strict';
const fs = require('node:fs');
const {TextDecoder} = require('node:util');
const {pruefen} = require('./pruefung.cjs');
try {
  if (process.argv.length !== 3) throw Error('Aufruf: node pruefen.cjs demo.json');
  const fd = fs.openSync(process.argv[2], 'r');
  let bytes;
  try {
    const stat = fs.fstatSync(fd);
    if (!stat.isFile() || stat.size > 128 * 1024) throw Error('Nur Dateien bis 128 KiB.');
    const buffer = Buffer.alloc(128 * 1024 + 1);
    let n = 0, count;
    while (n < buffer.length && (count = fs.readSync(fd, buffer, n, buffer.length - n, null))) n += count;
    if (n > 128 * 1024) throw Error('Datei zu groß.');
    bytes = buffer.subarray(0, n);
  } finally { fs.closeSync(fd); }
  const result = pruefen(JSON.parse(new TextDecoder('utf-8', {fatal:true}).decode(bytes)));
  process.stdout.write(JSON.stringify(result, null, 2) + '\n');
} catch (error) {
  process.stderr.write('Prüfung abgebrochen. Erwartet wird eine gültige hypothetische JSON-Datei.\n');
  process.exitCode = 2;
}
