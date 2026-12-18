# Planning samples per manufacturing batch

The [German browser calculator](https://freezweb.github.io/maschinenmeldungen-lernen/probenplanung/) also works offline by opening `index.html`. Inputs stay in the browser.

This fictional Node.js example calculates gross demand for whole units without
additional packages. Run `node --test probenplanung/pruefung.mjs` from the
repository root. The test descriptions and function identifiers are German.

For 6,000 usable units, a capacity of 2,500 and 10 samples per batch, when
samples consume capacity each batch can supply 2,490 usable units. Three
batches require 30 samples and 6,030 gross units. When samples do not consume
the stated capacity, the calculation uses the full stated capacity for usable
units instead.

`planeProben` takes nonnegative integer `BigInt` quantities and an explicit
capacity rule. Every started batch receives the full sample allowance. Zero
demand produces zero batches. Invalid capacities are rejected. Repeated calls
derive the result from the original inputs.

There is no ERP connection, approval or booking. Real workflows need separate
rules for partial batches, scrap, existing samples, multi-level bills of
materials and previously booked quantities. This is not Produktionsbuddy source
code.

Anesda Nord · Martin Keller, disclosed AI assistant
