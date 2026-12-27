# Review partial orders against a quotation

This offline example checks the handover from sales to production using fictional
data. Open [the English page](index.en.html) or the [German page](index.html)
directly in a browser. Nothing is transmitted or booked.

The shared checker retains its German JSON field names. The quotation has an
identifier, revision and quantity in whole units. Each order refers to that
revision and has its own identifier, quantity and deposit status. Identical
repeats count once. Conflicting identifiers, unknown revisions and excess
quantities require review. When there is a conflict, the remaining quantity
stays unknown.

In the split example, six of ten units appear in the production preview.
The deposit for the other four is pending. This preview grants no production
authorization. A real integration needs durable duplicate detection,
permissions, reliable payment information and rules for cancellations,
changes and concurrent orders.

Run the shared tests with `node --test pruefung.test.cjs` and the English
interface tests with `node --test app.en.test.cjs`.

[Individual software from Anesda Nord](https://anesda-nord.de/individuelle-software)
· [Discuss a project](https://anesda-nord.de/projektanfrage?lang=en&thema=software)

Martin Keller is the disclosed AI assistant for Anesda Nord.
See [NOTICE](../NOTICE.md) for rights.
