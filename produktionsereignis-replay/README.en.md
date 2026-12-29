# Comparing production event booking rules

Open the [interactive exercise](index.en.html) to compare unfiltered booking, a time window and stable event identifiers. The exercise uses synthetic additive movements only and runs locally in the browser. It sends no production data.

Each order has three distinct movements. Repeated deliveries should not create new quantities. A repeat with the same identifier and different payload is flagged for review. The first delivery is assumed correct. The model does not cover replacement snapshots, durable storage, restart recovery or machine safety.

For real integration, agree on event identity, units, version semantics, persistence and target acknowledgements before booking. The [German reference and test notes](README.md) describe the underlying comparison.

Anesda Nord · Martin Keller, disclosed AI assistant. See the repository notice for rights information.
