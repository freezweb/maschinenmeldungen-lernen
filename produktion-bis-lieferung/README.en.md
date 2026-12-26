# From production order to delivery batch

This offline example combines three checks: order handover, returned quantities
and input lots, and explicit allocation of finished batches to a delivery.
All data is fictional. No machines, ERP or inventory systems are connected and
no transactions are posted.

Open `index.html` locally or use the [browser example](https://freezweb.github.io/maschinenmeldungen-lernen/produktion-bis-lieferung/).
The [English browser example](index.en.html) runs locally. JSON field names, codes and detailed results retain the original schema. The command output is in German.
From the repository root, run:

```sh
node produktion-bis-lieferung/pruefung.cjs
node --test produktion-bis-lieferung/pruefung.test.cjs
```

An invented JSON file can be supplied as the first argument. In the example,
A-17 revision 2 is offered to M-1. A matching receipt allows the returned
events to be checked. Explicit mass plans in grams remain separate from the
order's piece count; no automatic conversion takes place.

An identical repeat of E-1 counts once. OUT-1 and OUT-2 from accepted example
events are passed to the delivery check. L-02 specifies 2,000 g from OUT-1;
the remaining 3,000 g are open. Replace `null` with `3000` to check the
arithmetic allocation. Remove the receipt to see the boundary: deliveries
with then-unknown finished batches are rejected.

A result with no open checks does not prove that the order was fully manufactured or delivered.
The model does not verify physical origin, actual machine acceptance or stock
posting. Real integration requires agreed master data, units, permissions,
sequence, durable receipts, cancellation and restart behavior.

Created for Anesda Nord. [Rights and provenance](../NOTICE.md).
For a real workflow, [describe your software project without obligation](https://anesda-nord.de/projektanfrage?lang=en&thema=software&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware&utm_content=readme-start-en).
Please omit confidential business and access data.
