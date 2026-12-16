"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { execFileSync } = require("node:child_process");
const { csvZuProben } = require("./csv.cjs");
const { pruefen } = require("../raw-io-impulse/pruefung.cjs");
const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
class Element {
  constructor() { this.children = []; this.events = {}; this.value = ""; this.textContent = ""; this.files = []; }
  addEventListener(name, fn) { this.events[name] = fn; }
  append(...nodes) { this.children.push(...nodes); }
  replaceChildren(...nodes) { this.children = nodes; }
  fire(name) { return this.events[name](); }
}
function browser() {
  const elements = Object.fromEntries(["csv", "file", "message", "result", "check", "demo", "clear"].map(id => [id, new Element()]));
  const document = { getElementById: id => elements[id], createElement: () => new Element(),
    createTextNode: value => ({ textContent: value }) };
  const context = vm.createContext({ document, TextEncoder });
  vm.runInContext(scripts[0][1], context);
  return { elements, context, evaluate: code => vm.runInContext(code, context) };
}
test("Generierte Datei entspricht Vorlage und gemeinsamen Funktionen", () => {
  execFileSync(process.execPath, [path.join(__dirname, "build-browser.cjs"), "--check"]);
  assert.equal(scripts.length, 1);
  assert.match(html, /connect-src 'none'/);
});
test("Browser und CLI liefern identische Ergebnisse", () => {
  const { evaluate } = browser();
  for (const csv of ["ms;high\n0;0\n20;0\n30;1\n50;1\n", fs.readFileSync(path.join(__dirname, "demo.csv"), "utf8"),
    "\uFEFFms;high\r\n0;0\r\n20;0\r\n30;1\r\n50;1\r\n80;1"]) {
    const actual = evaluate("JSON.stringify(pruefen(csvZuProben(" + JSON.stringify(csv) + ")))");
    assert.deepEqual(JSON.parse(actual), pruefen(csvZuProben(csv)));
  }
});
test("Ungültige Eingaben werden auch im Browser abgewiesen", () => {
  const { evaluate } = browser();
  for (const csv of ["", "ms;high\n1;0\n1;1", "ms;high\n0;2", "ms;high\n" + "0;0\n".repeat(501)])
    assert.throws(() => evaluate("csvZuProben(" + JSON.stringify(csv) + ")"));
});
test("Prüfen, Löschen und Beispiel sind verbunden", () => {
  const { elements: e } = browser();
  e.check.fire("click");
  assert.match(e.result.children[0].textContent, /Bestätigte Hochpegel: 2/);
  e.clear.fire("click"); assert.equal(e.csv.value, "");
  e.check.fire("click"); assert.match(e.message.textContent, /Erwartet/);
  e.demo.fire("click"); e.check.fire("click");
  assert.match(e.result.children[0].textContent, /Bestätigte Hochpegel: 2/);
});
test("Zu große Dateien und überholte Lesevorgänge ändern keine Eingabe", async () => {
  const { elements: e } = browser();
  e.file.files = [{ size: 131073, text: () => { throw Error("must not read"); } }];
  await e.file.fire("change"); assert.match(e.message.textContent, /größer/);
  let resolve;
  e.file.files = [{ size: 10, text: () => new Promise(r => { resolve = r; }) }];
  const pending = e.file.fire("change");
  e.csv.value = "eigene Eingabe"; e.csv.fire("input");
  resolve("ms;high\n0;0"); await pending;
  assert.equal(e.csv.value, "eigene Eingabe");
});
