const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const {assessCsv, buildAssessment} = require('../assets/csv-check.js');
const sample = fs.readFileSync(path.join(root, 'data/meldungen.csv'), 'utf8');
test('distributed sample has the published six decisions', () => {
  assert.deepEqual(assessCsv(sample).map(x => [x.line, x.id, x.status]), [
    [2, 'DEMO-E001', 'ÜBERNEHMEN'], [3, 'DEMO-E001', 'WIEDERHOLUNG'],
    [4, 'DEMO-E002', 'ZURÜCKSTELLEN'], [5, 'DEMO-E003', 'ZURÜCKSTELLEN'],
    [6, 'DEMO-E003', 'ZURÜCKSTELLEN'], [7, 'DEMO-E004', 'ÜBERNEHMEN'],
  ]);
});
test('correcting the missing assignment changes only that decision and report snapshot', () => {
  const changed = sample.replace('DEMO-E002;DEMO-M01;;', 'DEMO-E002;DEMO-M01;DEMO-A100;');
  const before = buildAssessment(sample), after = buildAssessment(changed);
  assert.equal(after.rows[2].status, 'ÜBERNEHMEN');
  for (const index of [0, 1, 3, 4, 5]) assert.deepEqual(after.rows[index], before.rows[index]);
  assert.equal(after.source, changed);
  assert.ok(after.reportText.includes(changed));
  assert.ok(!after.reportText.includes('DEMO-E002;DEMO-M01;;'));
});
test('malformed structure produces no partial assessment', () => {
  assert.throws(() => buildAssessment('ereignis_id;menge\nDEMO;10'));
});
test('standalone distribution embeds its own files and loads no remote assets', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.equal((html.match(/<script>/g) || []).length, 1);
  assert.ok(html.includes('data:image/png;base64,'));
  assert.ok(html.includes('data-csv-download'));
  const sitemap = '<link rel="sitemap" type="application/xml" href="sitemap.xml">';
  assert.equal((html.split(sitemap).length - 1), 1);
  assert.ok(fs.existsSync(path.join(root, 'sitemap.xml')));
  assert.equal((html.match(/<link\b[^>]*\bhref=/g) || []).length, 2);
  assert.ok(html.includes('<link rel="canonical" href="https://freezweb.github.io/maschinenmeldungen-lernen/">'));
  const resources = html.replace('<link rel="canonical" href="https://freezweb.github.io/maschinenmeldungen-lernen/">', '');
  const localResources = resources.replace(sitemap, '');
  assert.ok(!/<(?:script|iframe)\b[^>]*\bsrc=|<link\b[^>]*\bhref=/.test(localResources));
  assert.ok(!/<img\b[^>]*\bsrc="https?:/.test(html));
  assert.ok(!/\b(fetch|XMLHttpRequest|sendBeacon|localStorage|sessionStorage)\s*\(/.test(html));
});
test('browser entry points to the bundled batch-event comparison', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.ok(html.includes('href="chargenereignisse-experiment/index.html"'));
  assert.ok(fs.existsSync(path.join(root, 'chargenereignisse-experiment', 'index.html')));
});
