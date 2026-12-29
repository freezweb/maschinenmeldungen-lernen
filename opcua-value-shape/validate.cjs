'use strict';

// Local teaching example. Inputs are normalized JSON, not OPC UA wire values.
function review(record, nowMs, maxAgeMs) {
  const reject = reason => ({ decision: 'review', reason });
  if (!Number.isSafeInteger(nowMs) || !Number.isSafeInteger(maxAgeMs) || maxAgeMs < 0)
    throw new TypeError('Invalid review clock or age limit');
  if (!record || typeof record !== 'object' || Array.isArray(record))
    return reject('invalid_record');
  if (record.quality !== 'Good') return reject('quality_not_good');
  if (typeof record.sourceTime !== 'string' ||
      !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(record.sourceTime))
    return reject('invalid_source_time');
  const sourceMs = Date.parse(record.sourceTime);
  if (!Number.isFinite(sourceMs) || new Date(sourceMs).toISOString() !== record.sourceTime)
    return reject('invalid_source_time');
  if (sourceMs > nowMs) return reject('future_source_time');
  if (nowMs - sourceMs > maxAgeMs) return reject('stale_source_time');
  if (!Object.hasOwn(record, 'value')) return reject('missing_value');
  if (!Array.isArray(record.value)) return reject('expected_array');
  if (record.type === 'StringArray') {
    if (!record.value.every(x => typeof x === 'string')) return reject('invalid_element');
  } else if (record.type === 'Int16Array') {
    if (!record.value.every(x => Number.isInteger(x) && x >= -32768 && x <= 32767))
      return reject('invalid_element');
  } else return reject('unsupported_type');
  return { decision: 'candidate', value: [...record.value] };
}

module.exports = { review };
if (require.main === module) {
  const fs = require('node:fs');
  const [file, clock, age] = process.argv.slice(2);
  if (!file || !/^\d+$/.test(clock || '') || !/^\d+$/.test(age || '')) {
    console.error('Usage: node validate.cjs sample.json NOW_MS MAX_AGE_MS');
    process.exitCode = 2;
  } else {
    const records = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (!Array.isArray(records)) throw new TypeError('Expected a JSON array');
    console.log(JSON.stringify(records.map(r => ({ id: r.id, ...review(r, Number(clock), Number(age)) })), null, 2));
  }
}
