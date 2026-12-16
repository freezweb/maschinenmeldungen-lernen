const test = require("node:test");
const assert = require("node:assert/strict");
const { pruefen } = require("./pruefung.cjs");
const demo = require("./demo.json");
const p = (...werte) => werte.map(([ms, high]) => ({ ms, high }));

test("Prellen zählt nur einen stabilen Hochpegel", () => {
  assert.deepEqual(pruefen(demo).ereignisse, [
    { ms: 60, art: "bestaetigter_hochpegel" },
    { ms: 120, art: "bestaetigter_hochpegel" },
    { ms: 200, art: "messluecke" }
  ]);
  assert.equal(pruefen(demo).impulse, 2);
});
test("Anfang mit Hochpegel zählt ohne vorheriges Tief nicht", () => {
  assert.equal(pruefen(p([0,true],[10,true],[20,true])).impulse, 0);
});
test("Kurzer Hochpegel wird verworfen", () => {
  assert.equal(pruefen(p([0,false],[20,false],[25,true],[35,false])).impulse, 0);
});
test("Dauerhoch zählt nur einmal", () => {
  assert.equal(pruefen(p([0,false],[20,false],[30,true],[50,true],[70,true])).impulse, 1);
});
test("Messlücke verlangt erneut stabilen Tiefpegel", () => {
  assert.equal(pruefen(p([0,false],[20,false],[80,true],[100,true])).impulse, 0);
});
test("Nach Messlücke ist erneutes Scharfschalten möglich", () => {
  assert.equal(pruefen(p([0,false],[20,false],[80,false],[100,false],[110,true],[130,true])).impulse, 1);
});
test("Zeitreihenfolge und Typen werden geprüft", () => {
  for (const input of [p([1,false],[1,true]), p([2,true],[1,false]), [{ms:0,high:1}], [null]])
    assert.throws(() => pruefen(input));
});
test("Grenzen werden geprüft", () => {
  assert.throws(() => pruefen([], { entprellMs: 0 }));
  assert.throws(() => pruefen(Array(501).fill({ms:0,high:false})));
  assert.deepEqual(pruefen([]).ereignisse, []);
});
