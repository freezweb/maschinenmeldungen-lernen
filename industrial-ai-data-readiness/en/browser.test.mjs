import {test} from "node:test";
import assert from "node:assert/strict";
import {evaluate, presets} from "../scenarios.mjs";
import {formatReport} from "./browser.mjs";
const text = key => formatReport(evaluate(key, presets[key].load, presets[key].power));
test("English status for all six shared scenarios", () => {
  for (const [key, expected] of Object.entries({
    normal:"Within the demo range", duplicate:"Repeated event counted once",
    conflict:"Conflicting events excluded", quality:"Quality not approved",
    deviation:"Flag deviation for review", outside:"No score"
  })) assert.ok(text(key).includes(expected), key);
});
test("invalid inputs do not produce a score", () => {
  assert.equal(formatReport(evaluate("normal", 101, 5)), "Invalid measurement.");
});
test("conflicts never display a reference score", () => {
  assert.equal(text("conflict"), "Conflicting events excluded.");
  assert.ok(!text("conflict").includes("Reference"));
});

test("browser controls render scenarios and edited values", async () => {
  const element = () => ({
    value:"", textContent:"", children:[], handlers:{},
    replaceChildren() { this.children = []; },
    append(child) { this.children.push(child); },
    addEventListener(name, fn) { this.handlers[name] = fn; }
  });
  const nodes = Object.fromEntries(["#load","#power","#result","#rows","#choices"].map(k => [k,element()]));
  nodes["#load"].value = "50";
  nodes["#power"].value = "6.1";
  const buttons = Object.keys(presets).map(key => ({
    dataset:{case:key}, attributes:{},
    setAttribute(name, value) { this.attributes[name] = value; }
  }));
  globalThis.document = {
    querySelector: key => nodes[key],
    querySelectorAll: () => buttons,
    createElement: () => element()
  };
  try {
    await import("./browser.mjs?dom-test");
    assert.match(nodes["#result"].textContent, /Within the demo range/);
    const conflict = buttons.find(b => b.dataset.case === "conflict");
    nodes["#choices"].handlers.click({target:{closest:() => conflict}});
    assert.match(nodes["#result"].textContent, /Conflicting events excluded/);
    assert.equal(nodes["#rows"].children.length, 2);
    assert.equal(conflict.attributes["aria-pressed"], "true");
    nodes["#load"].value = "";
    nodes["#load"].handlers.input();
    assert.match(nodes["#result"].textContent, /Enter both measurements/);
  } finally { delete globalThis.document; }
});
