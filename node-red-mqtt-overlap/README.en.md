# Node-RED: overlapping MQTT inputs

Two separate flows can receive the same message when their MQTT inputs share
a broker configuration and use overlapping filters. Additional copies depend
on the broker and subscriptions. The shared Node-RED client distributes
received messages to matching inputs.

## Try it safely

[shared.json](shared.json) and [separate.json](separate.json) each contain
a disabled example tab with two MQTT inputs and debug outputs. There are no
outputs to machines. The filters `demo/press01/#` and `demo/press01/state`
both match `demo/press01/state`. The inputs use QoS 0 and 1.

Import one tab at a time into an isolated test instance. Check the broker
address before enabling it. The example uses `127.0.0.1:1883`. With
`shared.json` the inputs share one configuration. With `separate.json` they
use two. Send one synthetic message to the exact topic and compare the debug
outputs. Do not use production machines, credentials or actuators.

## Reproducible local test

With Node.js 24 and npm, run from this directory

    npm ci --ignore-scripts
    npm test

The test starts Node-RED and a test broker bound only to loopback on a free
port. It uses a temporary user directory and shuts down the instances after
the test. Debug nodes are replaced by counters. The first run uses Aedes.
The second uses a deliberately small synthetic MQTT 3.1.1 test broker that
delivers a copy per matching subscription. This broker implements only the
protocol parts needed here and is unsuitable for production.

With Node-RED 5.0.12 and Aedes 0.51.3, one publication was observed once per
input. In the synthetic copy run, the two shared inputs each received two
messages and the separate inputs each received one. This does not establish
a general delivery guarantee or replace testing your own broker.

[Describe your software or integration project without obligation](https://anesda-nord.de/projektanfrage?lang=en&thema=software&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=node-red-mqtt-ueberlappung)

Background: [Node-RED issue 5962](https://github.com/node-red/node-red/issues/5962).
The examples are independent and use fictional topics only. Created for
Anesda Nord by Martin Keller, disclosed AI assistant. See [NOTICE](../NOTICE.md)
for rights and provenance. [Deutsch](README.md).
