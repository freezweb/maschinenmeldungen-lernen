import {test} from "node:test";
import assert from "node:assert/strict";
import {evaluate,presets} from "./scenarios.mjs";
const run = key => evaluate(key,presets[key].load,presets[key].power);
test("normal and deviation",()=>{
  assert.equal(run("normal").observations[0].status,"within_demo_range");
  assert.equal(run("deviation").observations[0].status,"review");
});
test("duplicates and conflicts",()=>{
  assert.equal(run("duplicate").observations.length,1);
  assert.equal(run("duplicate").rejected[0].reason,"duplicate");
  assert.equal(run("conflict").observations.length,0);
  assert.ok(run("conflict").rejected.every(r=>r.reason==="conflicting_event"));
});
test("quality and extrapolation",()=>{
  assert.equal(run("quality").rejected[0].reason,"bad_quality");
  assert.equal(run("outside").observations[0].status,"outside_training_range");
});
test("edited invalid measurements are rejected",()=>{
  assert.equal(evaluate("normal",101,5).rejected[0].reason,"invalid_measurement");
});
