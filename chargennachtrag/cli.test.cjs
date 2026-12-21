'use strict';
const test = require('node:test'), assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const dir = __dirname;
const run = (...args) => spawnSync(process.execPath, [path.join(dir,'pruefe.cjs'), ...args], {encoding:'utf8'});
test('example matches the browser model and reports review items', () => {
  const out = run(path.join(dir,'beispiel.json'));
  assert.equal(out.status,1);
  const report = JSON.parse(out.stdout);
  const data = require('./beispiel.json');
  assert.deepEqual({stock:report.stock,rows:report.rows},require('./modell.cjs').evaluate(data));
  assert.deepEqual(report.counts,{accepted:2,duplicate:1,conflict:1,closed:1,stock:1,invalid:0});
  assert.deepEqual(report.stock,{'LOT-A':6000,'LOT-B':5000});
});
test('empty input array is a successful check', () => {
  const {evaluate} = require('./modell.cjs');
  assert.equal(evaluate([]).rows.length,0);
});
test('missing file and arguments fail without a partial report', () => {
  for (const result of [run(),run(path.join(dir,'missing-example.json'))]) {
    assert.equal(result.status,2); assert.equal(result.stdout,'');
  }
});
test('help is available', () => assert.equal(run('--help').status,0));
