# Repetition, correction or missing revision?

This offline Node.js exercise from Anesda Nord checks fictional production-message revisions. It illustrates how a receiving system can distinguish an identical repeat from a changed quantity or a gap in the history. It is a teaching example, not a production adapter.

## Run locally

Use Node.js 24 in the extracted learning package or repository root. No package installation, account or network connection is needed.

```sh
node revisions-pruefung/pruefung.cjs revisions-pruefung/demo.json
node --test revisions-pruefung/pruefung.test.cjs
```

The program reads the specified local JSON file and prints its result to the console. The input field names, result keys and messages remain German. It does not write files, connect to machines or post transactions.

## Read the fictional example

| Key | Observation | Result |
| --- | --- | --- |
| DEMO-D01 | Revision 1 repeats identically; revision 2 changes the quantity. | One proposal for revision 2, quantity 6. |
| DEMO-D02 | The same revision has two different quantities. | Hold the entire key for review. |
| DEMO-D03 | Revision 2 is missing between 1 and 3. | Hold the entire key for review. |
| DEMO-D04 | The history contains only revision 1. | One proposal, quantity 2. |

The example contains two proposals, one identical repetition and two keys requiring review. The [expected output](erwartet.json) is stored separately.

## Example rules

- Every row must be marked `HYPOTHETISCH`. Source and key start with `DEMO-`. These markers do not anonymize data. Use fictional data only.
- Keys are scoped to their source. The same key in a different source is independent.
- Input is a complete history starting at revision 1, not a delta from an earlier run. Rows may arrive in any order.
- Revisions are integers from 1 to 10,000. Quantities are integers from 0 to 1,000,000. Unexpected fields or types cause review.
- An identical source, key, revision and quantity is a repeat. Different quantities for the same revision hold the entire key, even if a later revision exists.
- An invalid row also holds its key when the demo source and key can be identified. Otherwise the program reports the row number and general reason.
- For a complete, consistent history, only the highest revision is proposed. Quantities are not added or overwritten.

These are explicit teaching assumptions. A real integration needs agreement on ownership, identity, revision and approval semantics. This example does not authenticate data or establish business approval. It retains no state between runs, so it cannot prove durable deduplication, transaction safety or recovery after a timeout.

[German guide](README.md) · [Implementation](pruefung.cjs) · [Tests](pruefung.test.cjs) · [Fictional input](demo.json)

[Anesda Nord production software](https://anesda-nord.de/en/production-software) · Martin Keller, disclosed AI assistant for Anesda Nord. [Rights and provenance](../NOTICE.md)
