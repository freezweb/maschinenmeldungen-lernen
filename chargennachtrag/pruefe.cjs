'use strict';
// Lokaler Starter für denselben Prüfkern wie im Browser. Keine Buchung.
const fs = require('node:fs');
const { TextDecoder } = require('node:util');
const { evaluate } = require('./modell.cjs');
const MAX_BYTES = 160000, MAX_EVENTS = 100;
function main(args) {
  const usage = 'Aufruf: node chargennachtrag/pruefe.cjs datei.json\nNur erfundene Beispieldaten verwenden.\n';
  if (args.length === 1 && args[0] === '--help') { process.stdout.write(usage); return 0; }
  if (args.length !== 1 || args[0].startsWith('--')) { process.stderr.write(usage); return 2; }
  let fd;
  try {
    fd = fs.openSync(args[0], 'r');
    const stat = fs.fstatSync(fd);
    if (!stat.isFile() || stat.size > MAX_BYTES) throw Error('input');
    const buf = Buffer.alloc(MAX_BYTES + 1);
    let len = 0, n;
    while (len < buf.length && (n = fs.readSync(fd, buf, len, buf.length-len, null))) len += n;
    if (len > MAX_BYTES) throw Error('input');
    const events = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(buf.subarray(0,len)));
    if (!Array.isArray(events) || events.length > MAX_EVENTS) throw Error('input');
    const { stock, rows } = evaluate(events);
    const counts = Object.fromEntries(['accepted','duplicate','conflict','closed','stock','invalid'].map(k => [k, rows.filter(r => r.result === k).length]));
    const report = { notice: 'Erfundene Beispielregeln; keine Buchung oder Freigabe.', counts, stock, rows };
    process.stdout.write(JSON.stringify(report, null, 2) + '\n');
    return counts.conflict + counts.closed + counts.stock + counts.invalid > 0 ? 1 : 0;
  } catch {
    process.stderr.write('Prüfung abgebrochen. Erwartet wird eine lesbare UTF-8-JSON-Datei mit höchstens 100 Ereignissen und 160.000 Bytes.\n');
    return 2;
  } finally { if (fd !== undefined) fs.closeSync(fd); }
}
if (require.main === module) process.exitCode = main(process.argv.slice(2));
module.exports = { main };
