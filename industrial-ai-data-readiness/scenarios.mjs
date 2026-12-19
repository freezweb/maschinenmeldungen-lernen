import {train, score} from "./readiness.mjs";
const row = (id, load, power, extra={}) => ({
  machine:"DEMO-M01", event_id:id, time:"2026-01-15T08:00:00Z",
  load_pct:load, power_kw:power, quality:"good", ...extra
});
const training = [row("T1",20,3.1),row("T2",40,4.9),row("T3",60,7.2),row("T4",80,9.0)];
const model = train(training,"DEMO-M01");
export const presets = {
  normal:{load:50,power:6.1}, duplicate:{load:50,power:6.1},
  conflict:{load:50,power:6.1}, quality:{load:50,power:6.1},
  deviation:{load:50,power:12}, outside:{load:95,power:10.5}
};
export function evaluate(scenario, load, power) {
  if (!Object.hasOwn(presets,scenario)) throw new Error("Unknown scenario");
  const first = row("E1",load,power,scenario === "quality" ? {quality:"bad"} : {});
  const rows = [first];
  if (scenario === "duplicate") rows.push({...first});
  if (scenario === "conflict") rows.push({...first,power_kw:power+1});
  return {rows, ...score(rows,model)};
}
