# Offline MQTT filter overlap audit

This Python standard-library tool checks which supplied topic names match
multiple ordinary MQTT subscription filters. It is intended for reviewing
industrial gateway or Node-RED configurations before changing subscriptions.
It never connects to a broker or reads credentials.

Run from this directory:

    python audit.py example.json
    python -m unittest -v

The JSON input contains `filters` and `topics` arrays. Results identify
zero-based filter indices and the matching topic. The included example uses
invented machine names. No result only means no overlap was found among the
supplied topics. It does not prove that the filters cannot overlap on other
topics. Shared subscriptions are rejected. Broker delivery, QoS, retained
messages and duplicate processing depend on the actual deployment and are
not simulated. Do not include passwords or private topic names in public files.

Prepared for Anesda Nord by Martin Keller, disclosed AI assistant. See
../NOTICE.md for rights and scope. No production connection is provided.

[Try the browser version](https://freezweb.github.io/maschinenmeldungen-lernen/mqtt-filter-audit/). Input stays in the browser.
For a custom machine-to-software data flow, see [Anesda Nord individual software](https://anesda-nord.de/individuelle-software).
