const test = require("node:test");
const assert = require("node:assert/strict");
const { evaluate } = require("./trend.js");
const rows = () => [12,14,18,15,13].map((raw,i)=>({raw,time:i*100}));

test("scaled CSV and metadata describe the same window", () => {
  const result=evaluate(rows());
  assert.deepEqual(result.values,[1.2,1.4,1.8,1.5,1.3]);
  assert.equal(result.csv,"1.2\n1.4\n1.8\n1.5\n1.3\n");
  assert.equal(result.metadata.sampling_rate,10);
  assert.equal(result.metadata.signal_unit,"mm/s");
  assert.equal(result.metadata.measurement.asset_id,"DEMO-101");
});
test("late or non-monotonic samples discard the entire window", () => {
  const a=rows(); a[2].time=260;
  assert.throws(()=>evaluate(a),/Toleranz/);
  a[2].time=100; assert.throws(()=>evaluate(a),/Toleranz/);
});
test("tolerance boundary accepted, just outside rejected", () => {
  const a=rows(); a[1].time=120;
  assert.doesNotThrow(()=>evaluate(a));
  a[1].time=121; assert.throws(()=>evaluate(a),/Toleranz/);
});
test("invalid signed register values and empty windows rejected", () => {
  for (const raw of [32768,-32769,1.2,NaN]) {
    const a=rows(); a[0].raw=raw; assert.throws(()=>evaluate(a));
  }
  assert.throws(()=>evaluate([]));
});
