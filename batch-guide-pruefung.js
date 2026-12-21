(function () {
  "use strict";
  function quantity(value) {
    if (!Number.isSafeInteger(value) || value < 0 || value > 1000000) {
      throw new Error("Bitte ganze Stückzahlen zwischen 0 und 1.000.000 eingeben.");
    }
    return value;
  }
  function split(a, b) {
    const rows = [a, b].map((r, i) => {
      const transferred = quantity(r.transferred), consumed = quantity(r.consumed);
      return {batch: i === 0 ? "A" : "B", transferred, consumed, remaining: transferred - consumed};
    });
    return {review: rows.some(r => r.remaining < 0), rows};
  }
  function stock(current, target, tracked, reference) {
    quantity(current); quantity(target);
    if (typeof tracked !== "boolean" || typeof reference !== "boolean") throw new Error("Ungültige Auswahl.");
    if (tracked && !reference && (current !== 0 || target !== 0)) return "Zuordnung prüfen";
    return current === target ? "Unverändert" : "Korrekturkandidat";
  }
  if (typeof module !== "undefined" && module.exports) module.exports = {split, stock};
  if (typeof document === "undefined") return;
  document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector("[data-batch-guide]");
    if (!form) return;
    const output = document.getElementById("guide-result");
    const english = document.documentElement.lang === "en";
    const translate = text => english ? ({
      "Bitte ganze Stückzahlen zwischen 0 und 1.000.000 eingeben.": "Enter whole quantities from 0 to 1,000,000.",
      "Ungültige Auswahl.": "Invalid selection.",
      "Bitte alle Stückzahlen eingeben.": "Enter all quantities.",
      "Zuordnung prüfen": "Review allocation",
      "Unverändert": "Unchanged",
      "Korrekturkandidat": "Correction candidate"
    }[text] || text) : text;

    const number = name => {
      const field = form.querySelector('[name="' + name + '"]');
      if (!field || field.value.trim() === "") throw new Error("Bitte alle Stückzahlen eingeben.");
      return Number(field.value);
    };
    const update = () => {
      try {
        if (form.dataset.batchGuide === "split") {
          const r = split({transferred:number("aTransfer"), consumed:number("aUsed")},
                          {transferred:number("bTransfer"), consumed:number("bUsed")});
          output.textContent = english
            ? r.rows.map(x => "Batch " + x.batch + ": " + x.remaining + " remaining").join(" · ") +
              ". " + (r.review ? "Negative remainder: review required." : "Quantities agree. Source-row provenance remains unverified.")
            : r.rows.map(x => "Charge " + x.batch + ": " + x.remaining + " Stück Rest").join(" · ") +
              ". " + (r.review ? "Negative Restmenge: prüfen." : "Mengensummen passen. Belegherkunft bleibt ungeprüft.");
        } else {
          const result = stock(number("current"), number("target"),
            form.querySelector('[name="tracked"]').checked, form.querySelector('[name="reference"]').checked);
          output.textContent = translate(result) + (english ? ". No posting authorization." : ". Keine Buchungsfreigabe.");
        }
      } catch (e) { output.textContent = translate(e.message); }
    };
    form.addEventListener("input", update);
    form.querySelector("[data-reset]").addEventListener("click", () => {
      form.querySelectorAll("input").forEach(f => {
        f.value = f.defaultValue;
        if (f.type === "checkbox") f.checked = f.defaultChecked;
      });
      update();
    });
    update();
  });
})();
