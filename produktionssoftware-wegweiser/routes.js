(function (root, factory) {
  const routes = factory();
  if (typeof module === "object" && module.exports) module.exports = routes;
  else root.ProductionGuide = routes;
})(globalThis, function () {
  "use strict";
  const base = "https://freezweb.github.io/maschinenmeldungen-lernen/";
  const routes = {
    machine: {
      title: "Alte Maschine und Messwerte",
      explanation: "Prüfen Sie zuerst Register, Datentyp und Wortfolge anhand lokaler Beispielwerte.",
      links: [["Modbus-Trendfenster prüfen", "modbus-trendfenster/"], ["Zählerüberlauf nachvollziehen", "zaehlerueberlauf-beleg/"]]
    },
    order: {
      title: "Auftrag an die Fertigung übergeben",
      explanation: "Vergleichen Sie Auftragskennung und Rückmeldung. Eine fehlende Quittung ist noch kein bestätigter Auftrag.",
      links: [["Fertigungsauftrag übergeben", "fertigungsauftrag-uebergabe/"], ["ERP-Quittung prüfen", "erp-ack-check/"]]
    },
    batch: {
      title: "Chargen und Teilmengen zuordnen",
      explanation: "Verfolgen Sie belegte Materialbewegungen und markieren Sie offene Zuordnungen.",
      links: [["Chargengenealogie mit CSV", "chargengenealogie-csv/"], ["ERP- und Fertigungszeilen vergleichen", "erp-chargenzeilen/"]]
    },
    events: {
      title: "Doppelte oder verspätete Meldungen",
      explanation: "Prüfen Sie Ereigniskennung und Reihenfolge, bevor eine Meldung erneut verarbeitet wird.",
      links: [["Maschinenereignisse übergeben", "maschinenereignis-uebergabe/"], ["OPC-UA-Warteschlange", "opcua-queue-lab/"]]
    }
  };
  const inquiry = "https://anesda-nord.de/projektanfrage?thema=software&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware-wegweiser";
  function get(id) {
    if (!Object.prototype.hasOwnProperty.call(routes, id)) return null;
    const r = routes[id];
    return {title:r.title, explanation:r.explanation, links:r.links.map(([label, path]) => ({label, url:base + path})), inquiry};
  }
  return {get, ids:Object.keys(routes), inquiry};
});
