# Check Modbus word order

The [offline page](https://freezweb.github.io/maschinenmeldungen-lernen/modbus-wortfolge/) compares four Float32 byte orders against one or two independent reference values. The fictional first sample matches ABCD and CDAB at the chosen tolerance. The second sample distinguishes them.

Tolerance is absolute and applies to each sample. Register addresses, scaling and device specifications require separate checks. No devices are queried, and a single match does not authorize a production integration.

Run `node build.mjs`, `node build.mjs --check` and `node --test *.test.mjs` in this directory. Open index.html locally. Inputs are never transmitted.
