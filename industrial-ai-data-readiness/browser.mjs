import {evaluate, presets} from "./scenarios.mjs";
const load = document.querySelector("#load"), power = document.querySelector("#power");
const result = document.querySelector("#result"), table = document.querySelector("#rows");
let current = "normal";
const labels = {
  duplicate:"Wiederholung einmal berücksichtigt", conflicting_event:"Widersprüchliche Meldungen ausgeschlossen",
  bad_quality:"Qualität nicht freigegeben", invalid_measurement:"Ungültiger Messwert",
  invalid_time:"Zeitangabe ungültig", missing_identity:"Kennung fehlt"
};
function render() {
  table.replaceChildren();
  if (load.value === "" || power.value === "") { result.textContent = "Bitte beide Messwerte eingeben."; return; }
  const report = evaluate(current,Number(load.value),Number(power.value));
  for (const r of report.rows) {
    const tr = document.createElement("tr");
    for (const value of [r.event_id,r.load_pct+" %",r.power_kw+" kW",r.quality === "good" ? "gut" : "schlecht"]) {
      const td = document.createElement("td"); td.textContent = value; tr.append(td);
    }
    table.append(tr);
  }
  const parts = report.observations.map(o => {
    if (o.status === "outside_training_range") return "Außerhalb des bekannten Lastbereichs von 20–80 %. Keine Bewertung.";
    if (o.status === "unknown_machine") return "Unbekannte Maschine. Keine Bewertung.";
    return (o.status === "review" ? "Abweichung zur Prüfung markieren. " : "Innerhalb des Demo-Bereichs. ") +
      "Referenz " + o.expected_kw.toFixed(2) + " kW, Differenz " + o.residual_kw.toFixed(2) + " kW.";
  });
  for (const r of report.rejected) parts.push(labels[r.reason] || r.reason);
  result.textContent = parts.join(" ");
}
document.querySelector("#choices").addEventListener("click", event => {
  const button = event.target.closest("button[data-case]");
  if (!button) return;
  current = button.dataset.case;
  for (const b of document.querySelectorAll("button[data-case]")) b.setAttribute("aria-pressed",String(b === button));
  load.value = presets[current].load; power.value = presets[current].power; render();
});
load.addEventListener("input",render); power.addEventListener("input",render); render();
