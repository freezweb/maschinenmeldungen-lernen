// Educational sample-and-hold model. No device or historian connection.
function compress(samples, deadband) {
  if (!Number.isFinite(deadband) || deadband < 0 || !samples.length) throw Error('Invalid input');
  const kept = [samples[0]];
  for (const point of samples.slice(1)) {
    if (deadband === 0 || Math.abs(point.value - kept.at(-1).value) >= deadband) kept.push(point);
  }
  return kept;
}
function runs(samples, threshold, end) {
  if (!Number.isFinite(threshold) || !samples.length || end <= samples.at(-1).time) throw Error('Invalid interval');
  const intervals = [];
  let start = null;
  for (let i = 0; i < samples.length; i++) {
    const p = samples[i], next = i + 1 < samples.length ? samples[i + 1].time : end;
    if (p.value >= threshold && start === null) start = p.time;
    if (p.value < threshold && start !== null) { intervals.push([start, p.time]); start = null; }
    if (i === samples.length - 1 && start !== null) intervals.push([start, next]);
  }
  return intervals;
}
function evaluate(samples, deadband, threshold, delay, end) {
  if (!Number.isFinite(delay) || delay < 0) throw Error('Invalid delay');
  const kept = compress(samples, deadband);
  const rawRuns = runs(samples, threshold, end), keptRuns = runs(kept, threshold, end);
  const alarms = rs => rs.filter(([a,b]) => b-a >= delay).map(([a,b]) => ({start:a+delay, end:b}));
  return {kept, rawRuns, keptRuns, rawAlarms:alarms(rawRuns), keptAlarms:alarms(keptRuns)};
}
function scenario(name) {
  const values = name === 'pulse' ? [8,8,8,8,8.8,8.8,8.8,8,8,8,8,8]
    : name === 'step' ? [8,8,8,10,10,10,10,10,8,8,8,8]
    : [8,8.4,8.7,9.1,9.5,9.9,10.2,9.8,9.2,8.6,8.2,8];
  return values.map((value,time) => ({time,value}));
}
if (typeof module !== 'undefined') module.exports = {compress,runs,evaluate,scenario};
