import {evaluate, presets} from "../scenarios.mjs";

const labels = {
  duplicate:"Repeated event counted once.",
  conflicting_event:"Conflicting events excluded.",
  bad_quality:"Quality not approved.",
  invalid_measurement:"Invalid measurement.",
  invalid_time:"Invalid timestamp.",
  missing_identity:"Missing identity."
};

export function formatReport(report) {
  const parts = report.observations.map(o => {
    if (o.status === "outside_training_range") return "Outside the known load range of 20–80%. No score.";
    if (o.status === "unknown_machine") return "Unknown machine. No score.";
    return (o.status === "review" ? "Flag deviation for review. " : "Within the demo range. ") +
      "Reference " + o.expected_kw.toFixed(2) + " kW, difference " + o.residual_kw.toFixed(2) + " kW.";
  });
  for (const reason of new Set(report.rejected.map(r => r.reason))) parts.push(labels[reason] || reason);
  return parts.join(" ");
}

if (typeof document !== "undefined") {
  const load = document.querySelector("#load"), power = document.querySelector("#power");
  const result = document.querySelector("#result"), table = document.querySelector("#rows");
  let current = "normal";
  function render() {
    table.replaceChildren();
    if (load.value === "" || power.value === "") {
      result.textContent = "Enter both measurements.";
      return;
    }
    const report = evaluate(current, Number(load.value), Number(power.value));
    for (const row of report.rows) {
      const tr = document.createElement("tr");
      for (const value of [row.event_id, row.load_pct + " %", row.power_kw + " kW", row.quality === "good" ? "good" : "poor"]) {
        const td = document.createElement("td");
        td.textContent = value;
        tr.append(td);
      }
      table.append(tr);
    }
    result.textContent = formatReport(report);
  }
  document.querySelector("#choices").addEventListener("click", event => {
    const button = event.target.closest("button[data-case]");
    if (!button) return;
    current = button.dataset.case;
    for (const b of document.querySelectorAll("button[data-case]")) b.setAttribute("aria-pressed", String(b === button));
    load.value = presets[current].load;
    power.value = presets[current].power;
    render();
  });
  load.addEventListener("input", render);
  power.addEventListener("input", render);
  render();
}
