"use strict";

const EventLab = (() => {
  const capacity = 3;
  const scans = Object.freeze([
    [1, 42, 101], [1, 42, 101], [1, 42, 999], [2, 42, 202],
    [1, 43, 101], [1, 42, 101], [2, 43, 202],
  ].map(Object.freeze));

  function classify(ledger, scan) {
    const [boot, counter, batch] = scan;
    const slot = ledger.findIndex(entry => entry[0] === boot && entry[1] === counter);
    if (slot !== -1) return { code: ledger[slot][2] === batch ? 2 : 3, ledger };
    if (ledger.length === capacity) return { code: 4, ledger };
    return { code: 1, ledger: [...ledger, [...scan]] };
  }

  return { capacity, scans, classify };
})();

if (typeof document === "undefined") {
  module.exports = EventLab;
} else {
  const step = document.getElementById("step");
  const reset = document.getElementById("reset");
  const body = document.getElementById("ledger");
  const de = document.getElementById("status-de");
  const en = document.getElementById("status-en");
  const names = [[], ["Neu", "New"], ["Wiederholung", "Repeat"], ["Konflikt", "Conflict"], ["Voll", "Full"]];
  let index = 0;
  let ledger = [];

  function renderLedger() {
    body.replaceChildren();
    for (let slot = 0; slot < EventLab.capacity; slot += 1) {
      const row = body.insertRow();
      const heading = document.createElement("th");
      heading.scope = "row";
      heading.textContent = String(slot + 1);
      row.append(heading);
      for (const value of ledger[slot] ?? ["—", "—", "—"]) {
        row.insertCell().textContent = String(value);
      }
    }
  }

  step.addEventListener("click", () => {
    if (index >= EventLab.scans.length) return;
    const scan = EventLab.scans[index];
    const [boot, counter, batch] = scan;
    const result = EventLab.classify(ledger, scan);
    ledger = result.ledger;
    index += 1;
    renderLedger();

    const finished = index === EventLab.scans.length;
    const [nameDe, nameEn] = names[result.code];
    de.textContent = `Scan ${index} von ${EventLab.scans.length}: Start-ID ${boot}, Zähler ${counter}, Charge ${batch}. ${result.code} · ${nameDe}. ${ledger.length}/${EventLab.capacity} belegt.${finished ? " Durchlauf beendet." : ""}`;
    en.textContent = `Scan ${index} of ${EventLab.scans.length}: boot ID ${boot}, counter ${counter}, batch ${batch}. ${result.code} · ${nameEn}. ${ledger.length}/${EventLab.capacity} occupied.${finished ? " Run complete." : ""}`;
    if (finished) {
      reset.focus();
      step.disabled = true;
    }
  });

  reset.addEventListener("click", () => {
    index = 0;
    ledger = [];
    renderLedger();
    de.textContent = "Scan 0 von 7. Bereit.";
    en.textContent = "Scan 0 of 7. Ready.";
    step.disabled = false;
    step.focus();
  });

  renderLedger();
  step.disabled = false;
  reset.disabled = false;
}
