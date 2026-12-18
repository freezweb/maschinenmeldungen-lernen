# Planning multiple output batches for one work order

This offline example checks a proposed mapping between a work order, planned
output batches and job-card reports. It uses fictional integer piece counts.
Each card records a batch, an employee identifier, good quantity and process
loss. Identical card IDs count once. Conflicting IDs, invalid reports and
overfilled batches are held for review.

Run from the repository root with Node.js:

```sh
node mehrfachchargen-45911-20261218/pruefung.cjs
node --test mehrfachchargen-45911-20261218/pruefung.test.cjs
```

An optional first argument supplies a JSON file in the format of `demo.json`.
The transfer preview contains only good quantities for fully reconciled,
unheld batches. It does not create Stock Entries or contact ERPNext.

For an actual implementation, agree on work-order revisions, unit conversion,
partial transfers, corrections, quality release, permissions and transactional
deduplication with the process owners. Employee identifiers here are fictional.

Prepared by Anesda Nord. [Individual software and integration](https://anesda-nord.de/individuelle-software).
