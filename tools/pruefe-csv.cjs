'use strict';

// © 2026 Anesda Nord UG (haftungsbeschränkt). Siehe ../NOTICE.md.
// Lokaler Konsolenstart derselben Beispielprüfung, keine neue Fachlogik.
const fs = require('node:fs');
const { TextDecoder } = require('node:util');
const { buildAssessment } = require('../assets/csv-check.js');

const usage = 'Aufruf: node tools/pruefe-csv.cjs [--text] datei.csv\nNur erfundene Beispieldaten verwenden. Siehe CLI.md.\n';
const maxBytes = 160000;

function main(args) {
  if (args.length === 1 && args[0] === '--help') {
    process.stdout.write(usage);
    return 0;
  }
  const text = args[0] === '--text';
  const files = text ? args.slice(1) : args;
  if (files.length !== 1 || files[0].startsWith('--')) {
    process.stderr.write(usage);
    return 2;
  }

  let descriptor;
  try {
    descriptor = fs.openSync(files[0], 'r');
    const stat = fs.fstatSync(descriptor);
    if (!stat.isFile() || stat.size > maxBytes) {
      throw new Error('Erwartet wird eine reguläre CSV-Datei mit höchstens 160.000 Bytes.');
    }
    // Auch bei einer zwischenzeitlich wachsenden Datei nur begrenzt lesen.
    const buffer = Buffer.alloc(maxBytes + 1);
    let length = 0;
    while (length < buffer.length) {
      const count = fs.readSync(descriptor, buffer, length, buffer.length - length, null);
      if (!count) break;
      length += count;
    }
    if (length > maxBytes) throw new Error('Die Datei überschreitet 160.000 Bytes.');
    const source = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(buffer.subarray(0, length));
    const result = buildAssessment(source);
    const counts = { accepted: 0, repeated: 0, held: 0 };
    const names = { ÜBERNEHMEN: 'accepted', WIEDERHOLUNG: 'repeated', ZURÜCKSTELLEN: 'held' };
    for (const row of result.rows) counts[names[row.status]]++;
    const output = text ? result.reportText : JSON.stringify({
      kind: 'hypothetical_csv_assessment',
      notice: 'Nur Beispielregeln; keine technische Freigabe, Buchung oder Schnittstellenanbindung.',
      counts,
      summary: result.summary,
      rows: result.rows,
    }, null, 2) + '\n';
    // Erst nach vollständiger Prüfung ausgeben; strukturelle Fehler liefern keinen Teilbericht.
    process.stdout.write(output);
    return counts.held ? 1 : 0;
  } catch (error) {
    const message = error.code || error instanceof TypeError
      ? 'Datei nicht lesbar oder keine gültige UTF-8-Datei.' : error.message;
    process.stderr.write('Prüfung abgebrochen: ' + message + '\n');
    return 2;
  } finally {
    if (descriptor !== undefined) fs.closeSync(descriptor);
  }
}

if (require.main === module) process.exitCode = main(process.argv.slice(2));
