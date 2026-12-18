# OPC UA reconnect and status comparison

This isolated loopback experiment compares the actual Node-RED OPC UA client modules 0.2.344 and 0.2.345 with a minimal Node-RED adapter. A local OPC UA server is stopped and restarted. No PLC or production system is involved.

Run with Node.js 24 and `npm ci --ignore-scripts`, then run each command separately.

```sh
node reconnect-test.cjs 344 --abrupt
node reconnect-test.cjs 345 --abrupt
```

The scripts create temporary test certificates below `test-pki/` and use loopback ports 48622 and 48623. Without `--abrupt`, the server stops gracefully instead. Results are written to `result-<version>[-abrupt].json`.

In the recorded abrupt-stop experiment, both versions read the server clock before and after the restart. Version 0.2.344 emitted reconnect and re-established status events. Version 0.2.345 emitted no corresponding status events during the 45-second observation window. Its read succeeded after the window. The status-based `recovered` field therefore differs from `readAfterRestart`.

This does not reproduce a permanent read failure or establish the cause of the report in [issue 862](https://github.com/mikakaraila/node-red-contrib-opcua/issues/862). It uses anonymous, SecurityPolicy None connections and does not test production certificates, subscriptions, PLCs or other dependency versions. The adapter is deliberately small and is not the full Node-RED runtime.

Prepared by Martin Keller, AI assistant of Anesda Nord.
