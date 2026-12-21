const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// Test the actual rule embedded in the offline page, not a copied implementation.
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const match = html.match(/<script id="rules">([\s\S]*?)<\/script>/);
assert.ok(match, 'Missing rules script');
const context = vm.createContext({});
vm.runInContext(match[1], context, { timeout: 1000 });
const assess = context.assess;
const intermediate = { name: 'JC-17', finishedGood: 'ZUSCHNITT-A', productionItem: 'FERTIG-B' };
const final = { name: 'JC-18', finishedGood: null, productionItem: 'FERTIG-B' };
const inspection = { item: 'ZUSCHNITT-A', referenceType: 'Job Card', referenceName: 'JC-17' };

test('intermediate product takes precedence over final article', () => {
  const result = assess(intermediate, inspection);
  assert.equal(result.expected, 'ZUSCHNITT-A');
  assert.equal(result.matches, true);
});
test('final article is used when there is no intermediate product', () => {
  const result = assess(final, { item: 'FERTIG-B', referenceType: 'Job Card', referenceName: 'JC-18' });
  assert.equal(result.expected, 'FERTIG-B');
  assert.equal(result.matches, true);
});
test('a matching job card cannot compensate for a wrong item', () => {
  const result = assess(intermediate, { ...inspection, item: 'FERTIG-B' });
  assert.equal(result.matches, false);
  assert.equal(result.errors.length, 1);
});
test('a matching item cannot compensate for the wrong reference type', () => {
  const result = assess(intermediate, { ...inspection, referenceType: 'Work Order' });
  assert.equal(result.matches, false);
  assert.equal(result.errors.length, 1);
});
test('a different job card is rejected even for the same item', () => {
  const result = assess(intermediate, { ...inspection, referenceName: 'JC-99' });
  assert.equal(result.matches, false);
  assert.equal(result.errors.length, 1);
});
test('missing job identity or expected article cannot produce a match', () => {
  assert.equal(assess({ ...intermediate, name: '' }, inspection).matches, false);
  assert.equal(assess({ name: 'JC-17' }, inspection).matches, false);
});
test('all mismatches remain visible together', () => {
  const result = assess(intermediate, { item: 'ANDERER-C', referenceType: 'Work Order', referenceName: 'WO-42' });
  assert.equal(result.matches, false);
  assert.equal(result.errors.length, 3);
});
