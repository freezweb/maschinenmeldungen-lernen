(() => {
  'use strict';
  const columns = ['beispiel', 'ereignis_id', 'maschine', 'auftrag', 'zeitpunkt', 'menge', 'einheit'];

  // Record starts retain physical CSV line numbers, including quoted newlines.
  function parseCsv(value) {
    if (value.length > 40000) throw new Error('Bitte höchstens 40.000 Zeichen eingeben.');
    const text = value.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
    if (text.includes('\0')) throw new Error('Die CSV enthält ein nicht unterstütztes Nullzeichen.');
    const records = [];
    let cells = [], cell = '', quoted = false, closed = false, line = 1, start = 1;
    function finishCell() { cells.push(cell); cell = ''; closed = false; }
    function finishRecord() {
      finishCell();
      if (!(cells.length === 1 && cells[0] === '')) records.push({line: start, cells});
      cells = [];
      if (records.length > 101) throw new Error('Bitte höchstens 100 Meldungen plus Kopfzeile prüfen.');
    }
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (quoted) {
        if (ch === '"') {
          if (text[i + 1] === '"') { cell += '"'; i++; }
          else { quoted = false; closed = true; }
        } else { cell += ch; if (ch === '\n') line++; }
      } else if (ch === ';') finishCell();
      else if (ch === '\n') { finishRecord(); line++; start = line; }
      else if (ch === '"') {
        if (cell || closed) throw new Error('CSV-Zeile ' + line + ': unerwartetes Anführungszeichen.');
        quoted = true;
      } else {
        if (closed) throw new Error('CSV-Zeile ' + line + ': nach einem schließenden Anführungszeichen muss ein Trennzeichen folgen.');
        cell += ch;
      }
    }
    if (quoted) throw new Error('Ein mit Anführungszeichen begonnener CSV-Wert ist nicht abgeschlossen.');
    if (cell || cells.length || closed) finishRecord();
    return records;
  }

  function validTime(value) {
    const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(Z|[+-](?:0\d|1[0-4]):[0-5]\d)$/.exec(value);
    if (!m) return false;
    const parts = m.slice(1, 7).map(Number);
    const [year, month, day, hour, minute, second] = parts;
    const d = new Date(0);
    d.setUTCFullYear(year, month - 1, day);
    d.setUTCHours(hour, minute, second, 0);
    return [d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate(), d.getUTCHours(), d.getUTCMinutes(), d.getUTCSeconds()].every((n, i) => n === parts[i]);
  }

  function assessCsv(text) {
    const records = parseCsv(text);
    if (!records.length || JSON.stringify(records[0].cells) !== JSON.stringify(columns)) {
      throw new Error('Bitte die sieben Spaltenüberschriften des Beispiels unverändert und in derselben Reihenfolge verwenden.');
    }
    const data = records.slice(1);
    if (!data.length) throw new Error('Unter der Kopfzeile fehlt mindestens eine Beispielmeldung.');
    for (const record of data) {
      if (record.cells.length !== columns.length) throw new Error('CSV-Zeile ' + record.line + ': erwartet werden genau sieben Spalten. Keine Meldung wurde zur Übernahme bewertet.');
    }
    const groups = new Map();
    for (const record of data) {
      const id = record.cells[1];
      if (id) {
        if (!groups.has(id)) groups.set(id, new Set());
        groups.get(id).add(JSON.stringify(record.cells));
      }
    }
    const seen = new Set();
    return data.map(({line, cells: row}) => {
      const id = row[1];
      let status = 'ZURÜCKSTELLEN', reason;
      if (id && groups.get(id).size > 1) reason = 'Gleiche Ereignis-ID mit abweichenden Angaben: alle Meldungen dieser ID klären';
      else if (row[0] !== 'HYPOTHETISCH') reason = 'Für diese Lernhilfe müssen alle Daten als HYPOTHETISCH gekennzeichnet sein';
      else if ([1, 2, 3].some(i => !row[i] || row[i].trim() !== row[i] || /[\r\n]/.test(row[i]))) reason = 'Ereignis-, Maschinen- und Auftragskennung müssen vollständig und ohne Rand-Leerzeichen vorliegen';
      else if (!validTime(row[4])) reason = 'Zeitpunkt mit gültigem Datum, Uhrzeit und ausdrücklicher Zeitzone fehlt';
      else if (!/^[1-9]\d{0,8}$/.test(row[5]) || row[6] !== 'Stück') reason = 'Dieses Beispiel erwartet positive ganze Stückzahlen (höchstens neun Ziffern) und die Einheit Stück';
      else if (seen.has(id)) { status = 'WIEDERHOLUNG'; reason = 'Vollständig identisch: in diesem Beispiel nicht erneut übernehmen'; }
      else { status = 'ÜBERNEHMEN'; reason = 'In diesem Beispiel vollständig und ohne widersprüchliche Ereignis-ID'; }
      seen.add(id);
      return {line, id, status, reason};
    });
  }

  const statusLabels = {ÜBERNEHMEN: 'Übernehmbar', WIEDERHOLUNG: 'Wiederholung', ZURÜCKSTELLEN: 'Zurückstellen'};

  function buildAssessment(text) {
    const rows = assessCsv(text);
    const counts = {ÜBERNEHMEN: 0, WIEDERHOLUNG: 0, ZURÜCKSTELLEN: 0};
    rows.forEach(row => counts[row.status]++);
    const summary = rows.length + ' Meldungen: ' + counts.ÜBERNEHMEN + ' im Beispiel übernehmbar, ' + counts.WIEDERHOLUNG + ' Wiederholung(en), ' + counts.ZURÜCKSTELLEN + ' zurückstellen.';
    const reportText = [
      'Anesda Nord – Prüfergebnis zum fiktiven CSV-Beispiel',
      '',
      'Diese Lernhilfe bewertet ausschließlich die Regeln des Beispiels.',
      'Das Ergebnis ist keine technische Freigabe und kein Importformat für eine reale Maschine oder Software.',
      '',
      summary,
      '',
      'BEWERTUNG DER URSPRÜNGLICHEN CSV-ZEILEN',
      ...rows.flatMap(row => [
        'CSV-Zeile ' + row.line + ' | Ereignis-ID: ' + JSON.stringify(row.id || '(fehlt)') + ' | ' + statusLabels[row.status],
        'Begründung: ' + row.reason,
        '',
      ]),
      'CSV-EINGABE ZU DIESEM ERGEBNIS',
      text,
      '',
      'FRAGEN FÜR DEN ERSTEN AUSTAUSCH',
      '- Welche Kennung bleibt bei einer Wiederholung gleich?',
      '- Wer klärt fehlende oder widersprüchliche Angaben?',
      '- Bedeutet eine Menge einen einzelnen Vorgang oder einen fortlaufenden Zählerstand?',
      '',
      'Zum Beispiel: https://anesda-nord.de/maschinenanbindung-checkliste#datenbeispiel',
      'Kontakt: Martin Keller, offengelegte KI-Assistenz von Anesda Nord',
      'Gemeinsames Postfach: martin.keller@anesda-nord.de',
      '',
    ].join('\n');
    return {source: text, rows, summary, reportText};
  }

  if (typeof module === 'object' && module.exports) {
    module.exports = {parseCsv, assessCsv, buildAssessment};
    return;
  }
  const root = document.querySelector('[data-csv-check]');
  if (!root) return;
  const input = root.querySelector('#machine-csv-input');
  const error = root.querySelector('#machine-csv-error');
  const result = root.querySelector('[data-csv-result]');
  const summary = root.querySelector('[data-csv-summary]');
  const tbody = root.querySelector('[data-csv-rows]');
  const run = root.querySelector('[data-csv-run]');
  const reset = root.querySelector('[data-csv-reset]');
  const download = root.querySelector('[data-csv-download]');
  const downloadStatus = root.querySelector('[data-csv-download-status]');
  let lastAssessment = null;
  function clear() {
    lastAssessment = null;
    if (download) download.disabled = true;
    if (downloadStatus) downloadStatus.textContent = '';
    result.hidden = true;
    error.hidden = true;
    error.textContent = '';
    summary.textContent = '';
    tbody.replaceChildren();
    input.removeAttribute('aria-invalid');
  }
  input.addEventListener('input', clear);
  reset.addEventListener('click', () => { input.value = input.defaultValue; clear(); input.focus(); });
  run.addEventListener('click', () => {
    clear();
    try {
      const assessment = buildAssessment(input.value);
      const rows = assessment.rows;
      for (const row of rows) {
        const tr = document.createElement('tr');
        for (const value of [row.line, row.id || '(fehlt)', statusLabels[row.status], row.reason]) {
          const td = document.createElement('td');
          td.textContent = String(value);
          tr.appendChild(td);
        }
        tbody.appendChild(tr);
      }
      summary.textContent = assessment.summary;
      lastAssessment = assessment;
      if (download) download.disabled = false;
      result.hidden = false;
    } catch (e) {
      error.textContent = e.message;
      error.hidden = false;
      input.setAttribute('aria-invalid', 'true');
    }
  });
  if (download) download.addEventListener('click', () => {
    if (!lastAssessment) return;
    if (lastAssessment.source !== input.value) {
      clear();
      error.textContent = 'Die Eingabe wurde geändert. Bitte die CSV zuerst erneut prüfen.';
      error.hidden = false;
      input.focus();
      return;
    }
    const file = new Blob(['\uFEFF', lastAssessment.reportText], {type: 'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'anesda-nord-datenbeispiel-pruefbericht.txt';
    link.hidden = true;
    root.appendChild(link);
    try {
      link.click();
      if (downloadStatus) downloadStatus.textContent = 'Der Textbericht wurde zum Herunterladen bereitgestellt.';
    } finally {
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
  });
  run.disabled = false;
  reset.disabled = false;
})();
