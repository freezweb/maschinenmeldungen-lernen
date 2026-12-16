"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { pruefen } = require("./pruefung.cjs");
const demo = require("./demo.json");

test("verlorene Antwort, Wiederholung und Konflikt verändern die Menge nur einmal", () => {
  const r = pruefen(demo);
  assert.equal(r.summe_stueck, 17);
  assert.equal(r.verschiedene_ereignisse, 2);
  assert.deepEqual(r.protokoll.map(x => x.ziel), ["einmal_erfasst", "wiederholung_ohne_addition", "konflikt_abgewiesen", "einmal_erfasst"]);
  assert.equal(r.protokoll[0].sender, "antwort_unbekannt");
});
test("gleiche Ereignisnummer verschiedener Maschinen bleibt getrennt", () => {
  assert.equal(pruefen([demo[1], { ...demo[1], maschine: "DEMO-M2" }]).summe_stueck, 24);
});
test("abweichende Charge oder Einheit wird nicht still addiert", () => {
  assert.equal(pruefen([demo[1], { ...demo[1], charge: "DEMO-C2" }]).summe_stueck, 12);
  assert.throws(() => pruefen([{ ...demo[1], einheit: "kg" }]));
});
test("ungültige und übergroße Eingaben werden abgewiesen", () => {
  for (const value of [-1, 0, 0.5, 1000001, NaN]) assert.throws(() => pruefen([{ ...demo[1], menge: value }]));
  assert.throws(() => pruefen([{ ...demo[1], id: "ECHT-1" }]));
  assert.throws(() => pruefen(Array(501).fill(demo[1])));
});
