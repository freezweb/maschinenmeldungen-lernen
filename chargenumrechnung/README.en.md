# Check pieces and weight per lot

This fictional exercise models a quantity handover from manufacturing to an ERP.
Open `en.html` alongside `pruefung.js` and `ui-en.js` in a browser. The calculation
uses the approved grams-per-piece factor for the requested lot only. A factor
for another lot, an unapproved factor or conflicting approved factors leaves the
association open. The exercise does not connect to machines or post to an ERP.

Run the shared calculation tests with `node --test pruefung.test.cjs` and the
English interface tests with `node --test en-ui.test.cjs`.

For real use, establish factor provenance, validity periods, measurement
uncertainty, rounding rules and posting approval with the responsible teams.
The examples do not establish production readiness.

Anesda Nord · Martin Keller, disclosed AI assistant. Rights information is in
[NOTICE](../NOTICE.md).
