#!/usr/bin/env node
'use strict';
const fs = require('node:fs');

const fields = ['orderId', 'machineId', 'programId', 'revision'];
const valid = row => row && fields.every(k => typeof row[k] === 'string' && row[k].trim() !== '');
const hasKey = row => row && ['orderId', 'machineId'].every(k => typeof row[k] === 'string' && row[k].trim() !== '');
const key = row => JSON.stringify([row.orderId, row.machineId]);

function check(orders, reports) {
  if (!Array.isArray(orders) || !Array.isArray(reports)) throw new TypeError('orders and reports must be arrays');
  const expected = new Map();
  const incomplete = new Set();
  for (const order of orders) {
    if (!hasKey(order) || order.approved !== true) continue;
    const k = key(order);
    if (!valid(order)) { incomplete.add(k); continue; }
    if (!expected.has(k)) expected.set(k, new Set());
    expected.get(k).add(JSON.stringify([order.programId, order.revision]));
  }
  return reports.map(report => {
    if (!valid(report)) return { report, status: 'incomplete' };
    if (incomplete.has(key(report))) return { report, status: 'incomplete_reference' };
    const versions = expected.get(key(report));
    if (!versions) return { report, status: 'no_approved_reference' };
    if (versions.size !== 1) return { report, status: 'ambiguous_reference' };
    const [programId, revision] = JSON.parse([...versions][0]);
    const status = programId === report.programId && revision === report.revision ? 'matches' : 'different';
    return { report, expected: { programId, revision }, status };
  });
}

if (require.main === module) {
  try {
    if (!process.argv[2]) throw new Error('Usage: node pruefen.cjs beispiel.json');
    const input = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
    console.log(JSON.stringify(check(input.orders, input.reports), null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
module.exports = { check };
