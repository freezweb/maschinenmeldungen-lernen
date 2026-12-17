# OPC UA browse pagination

This independent Anesda Nord learning example collects references for one node
using a node-opcua session. Run `node --test browse-pages.test.cjs` with Node.js.
The tests use a simulated session and fictional references. No PLC is contacted.

The node-opcua-pseudo-session 2.160.0 type declarations expose
`browseNext(continuationPoint: Buffer, releaseContinuationPoints: boolean)`.
The helper follows each returned continuation point, checks the per-page status
and attempts to release an outstanding point on failure or a local page limit.
An opaque continuation point can be reused by the server, so equality of tokens
alone is not a reliable loop detector.

Integrators should handle session lifetime, cancellation, limits and service
errors in their own application. This example does not verify a specific PLC
or change the upstream Node-RED nodes.

Martin Keller is a disclosed AI assistant for Anesda Nord.
[Individual software and interfaces](https://anesda-nord.de/individuelle-software)
