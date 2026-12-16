'use strict';
// © 2026 Anesda Nord UG (haftungsbeschränkt). Siehe NOTICE.md im Hauptverzeichnis.
const fs = require('node:fs');
const {TextDecoder} = require('node:util');
const {validate} = require('./pruefung.cjs');
const usage = 'Aufruf: node produktionsdaten-pruefer/cli.cjs auftraege.csv verwendungen.csv lieferungen.csv [--charge ID | --auftrag ID]\n';
const limit = 2097152;

function readCsv(path) {
  const fd = fs.openSync(path, 'r');
  try {
    if (!fs.fstatSync(fd).isFile()) throw Error('Keine reguläre Datei.');
    const buffer = Buffer.alloc(limit + 1);
    let size = 0;
    while (size < buffer.length) {
      const n = fs.readSync(fd, buffer, size, buffer.length - size, null);
      if (!n) break;
      size += n;
    }
    if (size > limit) throw Error('Datei überschreitet 2 MB.');
    return new TextDecoder('utf-8', {fatal:true}).decode(buffer.subarray(0, size));
  } finally { fs.closeSync(fd); }
}

function main(args) {
  if (args.length === 1 && args[0] === '--help') {
    process.stdout.write(usage); return 0;
  }
  if (![3,5].includes(args.length) || args.slice(0,3).some(x=>x.startsWith('--')) ||
      (args.length === 5 && (!['--charge','--auftrag'].includes(args[3]) || !args[4]))) {
    process.stderr.write(usage); return 2;
  }
  try {
    const input = Object.fromEntries(['orders','uses','ships'].map((k,i)=>[k,readCsv(args[i])]));
    const result = validate(input);
    const report = {errors:result.errors, balances:result.balances || []};
    if (!result.errors.length && args.length === 5) {
      const byLot = args[3] === '--charge', id = args[4], t = result.tables;
      const uses = t.uses.filter(x=>byLot ? x.materialcharge === id : x.auftrag === id);
      const lots = new Set(uses.map(x=>x.fertigungslos));
      const ships = t.ships.filter(x=>byLot ? lots.has(x.fertigungslos) : x.auftrag === id);
      report.trace = {uses, shipments:ships, limitation:'Lieferungen sind über das Fertigungslos zugeordnet. Eine genaue Materialmenge je Lieferung ist daraus nicht belegt.'};
    }
    process.stdout.write(JSON.stringify(report, null, 2)+'\n');
    return result.errors.length ? 1 : 0;
  } catch (error) {
    process.stderr.write('Eingabe konnte nicht vollständig gelesen werden. Bitte Dateipfade, UTF-8 und Größe prüfen.\n');
    return 2;
  }
}
if (require.main === module) process.exitCode = main(process.argv.slice(2));
module.exports = {main, readCsv};
