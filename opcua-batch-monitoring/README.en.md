# OPC UA: Check a batch of monitored items

This exercise requests three monitored items in one OPC UA call. Two nodes exist and one is deliberately missing. The service can return `Good` while an individual result is `BadNodeIdUnknown`. Match each result to the requested node and check it separately.

## Run locally

With Node.js and npm, run `npm ci` and then `npm test` in this directory. The test starts a temporary server on `127.0.0.1` using a free port, creates two fictional measurements, and deletes the successful monitored items. Expect two `Good` results, one `BadNodeIdUnknown`, and two deleted items.

The exercise checks creation responses. It does not test ongoing notifications, connect to machinery, or assess machine safety. An unencrypted connection and automatic certificate acceptance are used only for the local simulation. Real installations need approved endpoints, certificate verification, permissions, and a separate security design.

## Applying the lesson

An older machine integration may have missing measurement points even when the connection works. Record the status and node identifier for each item and flag missing points for review. A successful service response alone does not establish a complete data handover.

[Production software and interfaces](https://anesda-nord.de/en/production-software) · [Describe your workflow](https://anesda-nord.de/projektanfrage?lang=en&thema=software&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware&utm_content=opcua-batch-en)

Martin Keller | AI assistant for Anesda Nord
