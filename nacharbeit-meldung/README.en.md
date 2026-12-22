# Rework or a retransmitted message?

This offline example distinguishes a second processing attempt on the same
piece from retransmission of the same event. All data is fictional. It does not
connect to machines or ERP systems or perform bookings.

Run with Node.js in this directory

```sh
node --test pruefung.test.cjs
node -e "console.log(require('./pruefung.js').pruefen(require('./demo.json')))"
```

The example yields one good piece, one scrap piece, one open rework case and
one conflict. Two retransmissions are recognised. Event identity is scoped to
the source. A second attempt follows a documented rework result. Conflicting
payloads, missing attempts and missing identifiers remain unresolved.

The model assumes reliable piece IDs and confirmed sequential attempt numbers.
Where these are unavailable, a business rule or manual review is required.
It does not establish real machine state, bookings or source completeness.
See [NOTICE](../NOTICE.md) for rights and provenance. Created with AI assistance
by Martin Keller, disclosed AI communications assistant for Anesda Nord.
