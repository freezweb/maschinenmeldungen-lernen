(function (root) {
  "use strict";
  const labels = {
    export: "Dokumentierter Export", interface: "Dokumentierte Leseschnittstelle",
    capture: "Zusätzliche Erfassung prüfen", unknown: "Datenweg klären"
  };
  function evaluate(v) {
    const allowed = {
      flow: ["from","to","batch"], source: ["export","interface","none","unknown"],
      permission: ["yes","no","unknown"], identity: ["yes","no","unknown"],
      timing: ["yes","no","unknown"], target: ["yes","no","unknown"]
    };
    for (const [k, values] of Object.entries(allowed)) {
      if (!values.includes(v[k])) throw new Error("Unbekannte Auswahl: " + k);
    }
    const checks = [];
    if (v.permission !== "yes") checks.push("Zugriffsfreigabe und zulässigen Leseumfang mit den Verantwortlichen klären.");
    if (v.source === "unknown") checks.push("Vorhandene Exporte und dokumentierte Leseschnittstellen inventarisieren.");
    if (v.source === "none") checks.push("Geeignete zusätzliche Erfassung mit Anlagenverantwortlichen prüfen; keine Eingriffe an der Steuerung.");
    if (v.identity !== "yes") checks.push("Stabile Kennung für Auftrag, Ereignis oder Charge festlegen und an Beispieldaten prüfen.");
    if (v.timing !== "yes") checks.push("Zeitbezug, Messlücken und wiederholte Meldungen anhand einer Probe klären.");
    if (v.target !== "yes") checks.push("Zielsystem und verantwortliche Stelle für die Übernahme festlegen.");
    const ready = checks.length === 0;
    const source = v.source === "none" ? labels.capture : labels[v.source];
    const acceptance = v.flow === "batch"
      ? "Eine Teilmenge bleibt ihrer Quellcharge zugeordnet; eine Wiederholung zählt nicht erneut."
      : v.flow === "to"
      ? "Eine freigegebene Vorgabe und ihre Empfangsquittung bleiben getrennt; eine Wiederholung erzeugt keinen zweiten Auftrag."
      : "Eine Meldung wird genau einmal dem passenden Auftrag zugeordnet; unklare Zeitfenster bleiben zur Prüfung offen.";
    return { ready, source, checks, acceptance,
      next: ready ? "Mit freigegebenen Beispieldaten einen begrenzten Leseversuch planen." :
        "Die offenen Punkte vor einem technischen Pilotversuch klären." };
  }
  function inquiry(flow) {
    if (!["from","to","batch"].includes(flow)) throw new Error("Unbekannter Datenweg");
    return "https://anesda-nord.de/projektanfrage?thema=software&beispiel=" +
      (flow === "batch" ? "charge" : "produktion") +
      "&utm_source=maschinenmeldungen-lernen&utm_medium=lernhilfe&utm_campaign=altmaschinen-pilot";
  }
  if (typeof module !== "undefined" && module.exports) module.exports = {evaluate, inquiry};
  root.PilotCheck = {evaluate, inquiry};
  if (typeof document === "undefined") return;
  const form = document.getElementById("pilot");
  const result = document.getElementById("result");
  const out = document.getElementById("output");
  function resetResult() { result.hidden = true; out.replaceChildren(); }
  form.addEventListener("change", resetResult);
  form.addEventListener("reset", resetResult);
  document.getElementById("demo").addEventListener("click", () => {
    const example = {flow:"from",source:"export",permission:"yes",identity:"unknown",timing:"unknown",target:"yes"};
    for (const [k,v] of Object.entries(example)) form.elements[k].value = v;
    resetResult();
  });
  form.addEventListener("submit", e => {
    e.preventDefault(); resetResult();
    const values = Object.fromEntries(new FormData(form).entries());
    const r = evaluate(values);
    const p = document.createElement("p");
    p.textContent = r.source + ". " + r.next; out.append(p);
    const ul = document.createElement("ul");
    for (const c of r.checks) { const li = document.createElement("li"); li.textContent = c; ul.append(li); }
    if (r.checks.length) out.append(ul);
    const a = document.createElement("p");
    a.textContent = "Vorgeschlagene Abnahme: " + r.acceptance; out.append(a);
    document.getElementById("inquiry").href = inquiry(values.flow);
    result.hidden = false; result.scrollIntoView({block:"nearest"});
  });
})(typeof globalThis !== "undefined" ? globalThis : this);
