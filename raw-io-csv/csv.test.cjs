const test = require("node:test");
const assert = require("node:assert/strict");
const { csvZuProben } = require("./csv.cjs");
const { pruefen } = require("../raw-io-impulse/pruefung.cjs");

test("UTF-8-BOM und Windows-Zeilenenden", () => {
  assert.deepEqual(csvZuProben("\uFEFFms;high\r\n0;0\r\n20;1\r\n"),
    [{ms:0,high:false},{ms:20,high:true}]);
});
test("Export lässt sich mit der bestehenden Impulsprüfung auswerten", () => {
  const csv = "ms;high\n0;0\n20;0\n30;1\n50;1\n";
  assert.equal(pruefen(csvZuProben(csv)).impulse, 1);
});
test("Fehlende oder fremde Spalten werden nicht geraten", () => {
  for (const csv of ["", "time;high\n0;0", "ms;high\n0;true",
    "ms;high\n0;0;1", "ms;high\n0;0\n\n20;1", "ms;high\n\"0\";0"])
    assert.throws(() => csvZuProben(csv));
});
test("Zeit muss sicher und streng steigend sein", () => {
  for (const csv of ["ms;high\n1;0\n1;1", "ms;high\n2;0\n1;1",
    "ms;high\n-1;0", "ms;high\n9007199254740992;0"])
    assert.throws(() => csvZuProben(csv));
});
test("Mengen- und Größenbegrenzung", () => {
  assert.throws(() => csvZuProben("ms;high\n" + Array.from({length:501}, (_, i) => i + ";0").join("\n")));
  assert.throws(() => csvZuProben("x".repeat(128 * 1024 + 1)));
});
test("Leere Messreihe zählt keine Impulse", () => {
  assert.equal(pruefen(csvZuProben("ms;high\n")).impulse, 0);
});
