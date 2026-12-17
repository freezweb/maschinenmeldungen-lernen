"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const html = fs.readFileSync(path.join(__dirname,"index.html"),"utf8");
test("inquiry link has only fixed context and no CSV contents", () => {
  const links = [...html.matchAll(/href="([^"]*projektanfrage[^"]*)"/g)].map(m => m[1]);
  assert.deepEqual(links, ["https://anesda-nord.de/projektanfrage?thema=software&amp;beispiel=beide&amp;utm_source=maschinenmeldungen-lernen&amp;utm_medium=lernwerkzeug&amp;utm_campaign=csv-fertigungsereignisse"]);
  assert.match(html, /ohne CSV-Inhalte/);
});
test("standalone browser script shows sample, conflict, invalid input and reset", () => {
  const elements = Object.fromEntries(["csv","status","result","check","reset"].map(id =>
    [id,{value:"",textContent:"",handlers:{},addEventListener(type,fn){this.handlers[type]=fn;}}]));
  const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  vm.runInNewContext(script,{TextEncoder,document:{getElementById:id=>elements[id]}});
  assert.match(elements.status.textContent,/2 Kandidaten, 1 Wiederholung, 1 Konflikt/);
  assert.equal(JSON.parse(elements.result.textContent).conflicts[0].event_id,"E-002");
  elements.csv.value = "bad header";
  elements.check.handlers.click();
  assert.match(elements.status.textContent,/Strukturfehler/);
  assert.equal(elements.result.textContent,"");
  elements.reset.handlers.click();
  assert.equal(JSON.parse(elements.result.textContent).accepted.length,2);
});
