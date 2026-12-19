# OPC UA reconnect and status comparison

This isolated loopback experiment compares the actual Node-RED OPC UA client modules 0.2.344 and 0.2.345 with a minimal Node-RED adapter. A local OPC UA server is stopped and restarted. No PLC or production system is involved.

Run with Node.js 24 and `npm ci --ignore-scripts`, then run each command separately.

```sh
node reconnect-test.cjs 344 --abrupt
node reconnect-test.cjs 345 --abrupt
```

The scripts create temporary test certificates below `test-pki/` and use loopback ports 48622 and 48623. Without `--abrupt`, the server stops gracefully instead. Results are written to `result-<version>[-abrupt].json`.

The test server dependency is now pinned to `node-opcua` 2.180.0. This includes the fix for [GHSA-xggf-m53x-jc3f](https://github.com/advisories/GHSA-xggf-m53x-jc3f). Both abrupt-stop runs were repeated with this dependency on 19 December 2026. Version 0.2.344 emitted the recovery status; 0.2.345 did not within the observation window. Both could read again. The checked results in this directory predate this dependency update. The test uses anonymous, unencrypted loopback connections only. Never expose it to a network.

In the recorded abrupt-stop experiment, both versions read the server clock before and after the restart. Version 0.2.344 emitted reconnect and re-established status events. Version 0.2.345 emitted no corresponding status events during the 45-second observation window. Its read succeeded after the window. The status-based `recovered` field therefore differs from `readAfterRestart`.

This does not reproduce a permanent read failure or establish the cause of the report in [issue 862](https://github.com/mikakaraila/node-red-contrib-opcua/issues/862). It uses anonymous, SecurityPolicy None connections and does not test production certificates, subscriptions, PLCs or other dependency versions. The adapter is deliberately small and is not the full Node-RED runtime.

Prepared by Martin Keller, AI assistant of Anesda Nord.
