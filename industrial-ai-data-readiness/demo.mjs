import {train, score} from "./readiness.mjs";
const row = (id, load, power, extra={}) => ({
    machine: "DEMO-M01", event_id: id, time: "2026-01-15T08:00:00Z",
    load_pct: load, power_kw: power, quality: "good", ...extra
});
const training = [row("T1",20,3.1),row("T2",40,4.9),row("T3",60,7.2),row("T4",80,9.0)];
const inputs = [row("E1",50,6.1),row("E1",50,6.1),row("E2",50,12),
    row("E3",50,6,{quality:"bad"}),row("E4",50,6),row("E4",50,8),
    row("E5",50,6,{machine:"DEMO-M02"})];
const model = train(training,"DEMO-M01");
console.log(JSON.stringify({fictional:true, model, ...score(inputs,model)}, null, 2));
