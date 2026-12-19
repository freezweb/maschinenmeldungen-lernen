import {test} from "node:test";
import assert from "node:assert/strict";
import {prepare, train, score} from "./readiness.mjs";
const row = (id, load=40, power=5, extra={}) => ({
    machine:"M1", event_id:id, time:"2026-01-15T08:00:00Z",
    load_pct:load, power_kw:power, quality:"good", ...extra
});
const training = [row("a",10,2),row("b",20,3),row("c",30,4),row("d",40,5)];
test("exact duplicate is counted once", () => {
    const x=prepare([row("x"),row("x")]);
    assert.equal(x.accepted.length,1); assert.equal(x.rejected[0].reason,"duplicate");
});
test("conflicting identity rejects every version", () => {
    const x=prepare([row("x"),row("x",40,9)]);
    assert.equal(x.accepted.length,0); assert.ok(x.rejected.every(r=>r.reason==="conflicting_event"));
});
test("identity is scoped to machine", () => {
    assert.equal(prepare([row("x"),row("x",40,5,{machine:"M2"})]).accepted.length,2);
});
test("quality, identity, time and ranges are checked", () => {
    const x=prepare([row("",40),row("a",40,5,{quality:"bad"}),row("b",40,5,{time:"yesterday"}),row("c",101)]);
    assert.deepEqual(x.rejected.map(r=>r.reason),["missing_identity","bad_quality","invalid_time","invalid_measurement"]);
});
test("fits a baseline on valid training data", () => {
    const m=train(training,"M1");
    assert.equal(m.slope,0.1); assert.equal(m.intercept,1); assert.equal(m.rmse,0);
});
test("insufficient or constant training data fail", () => {
    assert.throws(()=>train(training.slice(0,3),"M1"));
    assert.throws(()=>train([row("a"),row("b"),row("c"),row("d")],"M1"));
});
test("scoring separates deviations, missing data and unknown machines", () => {
    const m=train(training,"M1");
    const x=score([row("a",40,5),row("b",40,12),row("c",40,5,{quality:"bad"}),row("d",40,5,{machine:"M2"})],m);
    assert.deepEqual(x.observations.map(r=>r.status),["within_demo_range","review","unknown_machine"]);
    assert.equal(x.rejected[0].reason,"bad_quality");
});

test("invalid calendar dates and ambiguous offsets are rejected", () => {
    const times=["2026-02-30T08:00:00Z","2026-01-15T24:00:00Z","2026-01-15T08:00:00",
        "2026-01-15T08:00:00+14:30","2026-01-15T08:00:00+01:00"];
    const x=prepare(times.map((time,i)=>row(String(i),40,5,{time})));
    assert.equal(x.accepted.length,1); assert.equal(x.rejected.length,4);
});

test("do not extrapolate or score invalid models", () => {
    const m=train(training,"M1");
    assert.equal(score([row("x",80,9)],m).observations[0].status,"outside_training_range");
    assert.throws(()=>score([row("x")],{...m,rmse:NaN}));
});
