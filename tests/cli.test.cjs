const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { spawnSync } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const cli = path.join(root, 'tools/pruefe-csv.cjs');
const sample = fs.readFileSync(path.join(root, 'data/meldungen.csv'), 'utf8');
const { buildAssessment } = require('../assets/csv-check.js');
const run = (...args) => spawnSync(process.execPath, [cli, ...args], { encoding: 'utf8' });

function fixture(t, data) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'anesda-csv-cli-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const file = path.join(dir, 'beispiel.csv');
  fs.writeFileSync(file, data);
  return file;
}

test('real CLI reports the same six decisions and signals held rows', () => {
  const result = run(path.join(root, 'data/meldungen.csv'));
  assert.equal(result.status, 1);
  assert.equal(result.stderr, '');
  const output = JSON.parse(result.stdout);
  assert.deepEqual(output.counts, { accepted: 2, repeated: 1, held: 3 });
  assert.deepEqual(output.rows, buildAssessment(sample).rows);
  assert.equal(output.summary, buildAssessment(sample).summary);
  assert.equal(Object.hasOwn(output, 'source'), false);
});

test('a complete fictional row returns zero and remains unchanged on disk', (t) => {
  const source = sample.split('\n').slice(0, 2).join('\n') + '\n';
  const file = fixture(t, source);
  const result = run(file);
  assert.equal(result.status, 0);
  assert.deepEqual(JSON.parse(result.stdout).counts, { accepted: 1, repeated: 0, held: 0 });
  assert.equal(fs.readFileSync(file, 'utf8'), source);
});

test('text mode contains exactly the existing snapshot report', () => {
  const result = run('--text', path.join(root, 'data/meldungen.csv'));
  assert.equal(result.status, 1);
  assert.equal(result.stdout, buildAssessment(sample).reportText);
  assert.equal(result.stderr, '');
});

test('a later malformed row prevents every partial report', (t) => {
  const file = fixture(t, sample + '\nHYPOTHETISCH;zu;wenig\n');
  const result = run(file);
  assert.equal(result.status, 2);
  assert.equal(result.stdout, '');
  assert.match(result.stderr, /Prüfung abgebrochen/);
});

test('invalid UTF-8 is rejected instead of silently substituting characters', (t) => {
  const file = fixture(t, Buffer.from([0xc3, 0x28]));
  const result = run(file);
  assert.equal(result.status, 2);
  assert.equal(result.stdout, '');
  assert.match(result.stderr, /UTF-8/);
});

test('oversized input produces no result', (t) => {
  const result = run(fixture(t, Buffer.alloc(160001, 65)));
  assert.equal(result.status, 2);
  assert.equal(result.stdout, '');
});

test('missing files and unknown options fail without results', () => {
  for (const args of [[path.join(root, 'NICHT-VORHANDEN.csv')], ['--unknown'], ['--text']]) {
    const result = run(...args);
    assert.equal(result.status, 2);
    assert.equal(result.stdout, '');
  }
});

test('help needs no input and states the fictional-data limit', () => {
  const result = run('--help');
  assert.equal(result.status, 0);
  assert.match(result.stdout, /Nur erfundene Beispieldaten/);
  assert.equal(result.stderr, '');
});
