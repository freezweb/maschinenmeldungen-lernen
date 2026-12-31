"use strict";

const assert = require("node:assert/strict");
const { existsSync, readFileSync } = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const { capacity, scans, classify } = require("./lab.js");

const packagedSource = path.join(__dirname, "../EventLab.st");
const source = readFileSync(process.env.EVENTLAB_ST || (existsSync(packagedSource)
  ? packagedSource : path.join(__dirname, "../../openplc-event-lab-20261231/EventLab.st")), "utf8");

function fixture(name) {
  const match = source.match(new RegExp(
    String.raw`\b${name}\s*:\s*ARRAY\s*\[1\.\.(\d+)\]\s*OF INT\s*:=\s*\[([\d,\s]+)\]`,
  ));
  assert.ok(match, `Missing ST fixture: ${name}`);
  const values = match[2].split(",").map(value => Number(value.trim()));
  assert.equal(values.length, Number(match[1]));
  return values;
}

function run(rows) {
  let ledger = [];
  const codes = rows.map(row => {
    const result = classify(ledger, row);
    ledger = result.ledger;
    return result.code;
  });
  return { codes, ledger };
}

test("all seven JavaScript input rows and outcomes match the actual ST fixtures", () => {
  const [boot, counter, batch] = ["Boot", "Counter", "Batch"].map(fixture);
  assert.deepEqual(scans, boot.map((value, index) => [value, counter[index], batch[index]]));
  assert.match(source, new RegExp(String.raw`SeenBoot\s*:\s*ARRAY\s*\[1\.\.${capacity}\]`));
  assert.deepEqual(run(scans), {
    codes: fixture("Expected"),
    ledger: [[1, 42, 101], [2, 42, 202], [1, 43, 101]],
  });
});

test("after full capacity, a known key still reports a conflict or repeat", () => {
  assert.deepEqual(run([[9, 0, 7], [8, 0, 7], [7, 0, 7], [6, 0, 7], [9, 0, 8], [9, 0, 7]]), {
    codes: [1, 1, 1, 4, 3, 2],
    ledger: [[9, 0, 7], [8, 0, 7], [7, 0, 7]],
  });
});

test("only new assignments change the ledger, and the input row is copied", () => {
  const scan = [9, 0, 7];
  const empty = Object.freeze([]);
  const result = classify(empty, scan);
  scan[2] = 8;
  assert.deepEqual(result, { code: 1, ledger: [[9, 0, 7]] });
  for (const [incoming, code] of [[[9, 0, 8], 3], [[9, 0, 7], 2]]) {
    const subsequent = classify(result.ledger, incoming);
    assert.equal(subsequent.code, code);
    assert.equal(subsequent.ledger, result.ledger);
  }
  assert.deepEqual(empty, []);
  assert.deepEqual(result.ledger, [[9, 0, 7]]);
});
